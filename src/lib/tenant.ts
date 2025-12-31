/**
 * Tenant Configuration
 *
 * Configuración centralizada para multitenancy en Carga360.
 * Todos los datos deben incluir tenant_id para separación de datos.
 */

import { createClient } from "@/lib/supabase";

/**
 * Tenant ID de demostración
 * Este es el tenant único usado para la versión demo de la aplicación.
 * Todos los datos (conductores, vehículos, rutas, despachos, etc.)
 * deben usar este tenant_id.
 */
export const DEMO_TENANT_ID = "00000000-0000-0000-0000-000000000001";

/**
 * Obtiene el tenant_id actual del usuario autenticado
 *
 * Consulta la base de datos usando la función get_user_tenant_id()
 * que retorna el tenant_id asociado al usuario logueado.
 *
 * @returns El UUID del tenant actual
 */
export async function getCurrentTenantId(): Promise<string> {
  try {
    const supabase = createClient();

    // Llamar a la función de la BD que obtiene el tenant del usuario
    const { data, error } = await supabase.rpc("get_user_tenant_id");

    if (error) {
      console.error("Error obteniendo tenant_id:", error);
      return DEMO_TENANT_ID;
    }

    return data || DEMO_TENANT_ID;
  } catch (error) {
    console.error("Error en getCurrentTenantId:", error);
    return DEMO_TENANT_ID;
  }
}

/**
 * Versión síncrona que retorna el tenant de demo
 * Usar solo cuando no se pueda usar async/await
 */
export function getCurrentTenantIdSync(): string {
  return DEMO_TENANT_ID;
}

/**
 * Verifica si un tenant_id es válido
 * @param tenantId - El tenant_id a verificar
 * @returns true si es un UUID válido
 */
export function isValidTenantId(tenantId: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(tenantId);
}

/**
 * Genera la ruta de storage para un tenant específico
 *
 * Estructura de storage:
 * {tenant_id}/
 *   ├── despachos/
 *   │   └── {despacho_id}/
 *   │       └── orden_carga.pdf
 *   ├── conductores/
 *   │   └── {conductor_id}/
 *   │       ├── licencia.pdf
 *   │       └── documento.pdf
 *   └── vehiculos/
 *       └── {vehiculo_id}/
 *           ├── soat.pdf
 *           └── tecnomecanica.pdf
 *
 * @param entityType - Tipo de entidad (despachos, conductores, vehiculos)
 * @param entityId - ID de la entidad
 * @param fileName - Nombre del archivo
 * @param tenantId - ID del tenant (opcional, usa el actual por defecto)
 * @returns La ruta completa en storage
 */
export function getTenantStoragePath(
  entityType: "despachos" | "conductores" | "vehiculos" | "documentos",
  entityId: string,
  fileName: string,
  tenantId?: string,
): string {
  const tid = tenantId || getCurrentTenantId();
  return `${tid}/${entityType}/${entityId}/${fileName}`;
}

/**
 * Extrae el tenant_id de una ruta de storage
 * @param storagePath - Ruta en storage
 * @returns El tenant_id o null si no se puede extraer
 */
export function extractTenantIdFromPath(storagePath: string): string | null {
  const parts = storagePath.split("/");
  if (parts.length > 0 && isValidTenantId(parts[0])) {
    return parts[0];
  }
  return null;
}

/**
 * Tipo para objetos con tenant_id
 */
export interface TenantAware {
  tenant_id: string;
}

/**
 * Agrega tenant_id a un objeto de inserción
 * @param data - Datos a insertar
 * @param tenantId - ID del tenant (opcional, usa el actual por defecto)
 * @returns Datos con tenant_id incluido
 */
export function withTenantId<T extends Record<string, any>>(
  data: T,
  tenantId?: string,
): T & TenantAware {
  return {
    ...data,
    tenant_id: tenantId || DEMO_TENANT_ID,
  };
}

/**
 * Versión async de withTenantId que obtiene el tenant de la BD
 * @param data - Datos a insertar
 * @param tenantId - ID del tenant (opcional, usa el actual por defecto)
 * @returns Datos con tenant_id incluido
 */
export async function withTenantIdAsync<T extends Record<string, any>>(
  data: T,
  tenantId?: string,
): Promise<T & TenantAware> {
  const tid = tenantId || (await getCurrentTenantId());
  return {
    ...data,
    tenant_id: tid,
  };
}

/**
 * Configuración de tenant
 */
export interface TenantConfig {
  id: string;
  nombre: string;
  subdomain: string;
  activo: boolean;
}

/**
 * Obtiene la configuración del tenant actual desde la BD
 *
 * @returns Configuración del tenant
 */
export async function getTenantConfig(): Promise<TenantConfig> {
  try {
    const supabase = createClient();
    const tenantId = await getCurrentTenantId();

    const { data, error } = await supabase
      .from("tenants")
      .select("id, name, subdomain, active")
      .eq("id", tenantId)
      .single();

    if (error || !data) {
      return {
        id: DEMO_TENANT_ID,
        nombre: "Demo",
        subdomain: "demo",
        activo: true,
      };
    }

    return {
      id: data.id,
      nombre: data.name,
      subdomain: data.subdomain,
      activo: data.active,
    };
  } catch (error) {
    console.error("Error obteniendo configuración del tenant:", error);
    return {
      id: DEMO_TENANT_ID,
      nombre: "Demo",
      subdomain: "demo",
      activo: true,
    };
  }
}

/**
 * Constantes para nombres de tablas con multitenancy
 */
export const TENANT_TABLES = {
  CONDUCTORES: "conductores",
  VEHICULOS: "vehiculos",
  RUTAS: "rutas",
  REMESAS: "remesas",
  MANIFIESTOS: "manifiestos",
  DESPACHOS: "despachos",
  ORDENES_DE_CARGA: "ordenes_de_carga",
  DOCUMENTOS: "documentos",
  DOCUMENTO_VALIDACIONES: "documento_validaciones",
} as const;

/**
 * Helper para construir queries con tenant_id
 */
export const TenantQueryBuilder = {
  /**
   * Agrega filtro de tenant_id a una query de Supabase
   * @param query - Query de Supabase
   * @param tenantId - ID del tenant (opcional, usa el actual por defecto)
   * @returns Query con filtro aplicado
   */
  filterByTenant<T>(query: any, tenantId?: string): any {
    const tid = tenantId || getCurrentTenantId();
    return query.eq("tenant_id", tid);
  },
};

/**
 * Valida que un registro pertenezca al tenant actual
 * @param record - Registro a validar
 * @param tenantId - ID del tenant (opcional, usa el actual por defecto)
 * @returns true si el registro pertenece al tenant
 */
export function validateTenantOwnership(
  record: TenantAware,
  tenantId?: string,
): boolean {
  const tid = tenantId || getCurrentTenantId();
  return record.tenant_id === tid;
}

/**
 * Error cuando un registro no pertenece al tenant actual
 */
export class TenantMismatchError extends Error {
  constructor(message = "El registro no pertenece al tenant actual") {
    super(message);
    this.name = "TenantMismatchError";
  }
}
