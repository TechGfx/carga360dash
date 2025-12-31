// src/types/despacho.ts

// Corresponds to the 'despacho_estado' enum in the database
export const DESPACHO_ESTADOS = [
  "planificado",
  "listo",
  "bloqueado",
  "en_transito",
  "finalizado",
  "cancelado",
] as const;
export type DespachoEstado = (typeof DESPACHO_ESTADOS)[number];

// Type for the validation snapshot stored as JSON in the despachos table
export interface ValidationSnapshot {
  timestamp: string;
  version: string;
  results: {
    entity: "vehiculo" | "conductor" | "empresa";
    entityId: string;
    isValid: boolean;
    checks: {
      document: string;
      status: string; // e.g., 'valido', 'vencido'
      source: string; // e.g., 'api_runt'
      verifiedAt: string;
    }[];
  }[];
}

// Main type for a Despacho, mapping to the 'despachos' table
export interface Despacho {
  id: string; // uuid
  documento_orden_carga_id?: string | null; // This now points to the 'documentos' table
  vehiculo_id: string; // uuid
  conductor_id: string; // uuid
  ruta_id?: string | null; // uuid
  manifiesto_id?: string | null; // uuid
  remesa_id?: string | null; // uuid
  estado: DespachoEstado;
  validation_snapshot?: ValidationSnapshot | null;
  observaciones_bloqueo?: string | null;
  fecha_planificada_salida?: string | null; // ISO 8601 string
  fecha_real_salida?: string | null; // ISO 8601 string
  fecha_finalizado?: string | null; // ISO 8601 string
  created_at: string; // ISO 8601 string
  updated_at: string; // ISO 8601 string
}

// Type for creating a new Despacho
export type NewDespachoData = {
  vehiculo_id: string;
  conductor_id: string;
  ruta_id?: string;
  manifiesto_id?: string;
  remesa_id?: string;
  documento_orden_carga_id?: string; // Correct field name
  fecha_planificada_salida?: string;
  estado?: DespachoEstado;
};
