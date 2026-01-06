import { Route } from "./route";
import { Driver } from "./driver";
import { Vehicle } from "./vehicle";

export type ManifestStatus =
  | "borrador"
  | "emitido"
  | "en_transito"
  | "cumplido"
  | "anulado";
export type CargaNaturaleza =
  | "normal"
  | "peligrosa"
  | "refrigerada"
  | "extradimensionada"
  | "ganado";
export type TipoOperacion =
  | "general"
  | "importacion"
  | "exportacion"
  | "urbano";
export type ResponsablePago = "E" | "R" | "D"; // Empresa, Remitente, Destinatario

export interface Manifest {
  id: string;
  numero_manifiesto: string; // Consecutivo interno
  fecha_emision: string; // ISO Date YYYY-MM-DD

  // Relaciones (IDs)
  conductor_id: string;
  conductor_dos_id?: string | null; // Segundo conductor (opcional)
  vehiculo_id: string;
  ruta_id: string;

  // Titular (Dueño del manifiesto/pago)
  titular_nombre: string;
  titular_cedula: string;

  // Datos Operativos
  tipo_operacion: TipoOperacion;
  naturaleza_carga: CargaNaturaleza;
  descripcion_carga: string;

  // Actores
  remitente: string;
  destinatario: string;

  // Datos Financieros & Liquidación
  valor_flete: number;
  valor_anticipo: number;
  retencion_fuente: number; // Porcentaje o Valor
  retencion_ica: number; // Porcentaje (ej: 0.004)
  valor_neto_pagar: number; // Calculado

  fecha_pago_saldo: string;
  lugar_pago_saldo: string; // Ciudad

  responsable_cargue: ResponsablePago;
  responsable_descargue: ResponsablePago;

  // RNDC (Ministerio de Transporte)
  rndc_estado?: "pendiente" | "autorizado" | "rechazado";
  rndc_numero_autorizacion?: string;
  rndc_fecha_autorizacion?: string;

  // Vinculación de Remesas (Array de IDs)
  remesas_asociadas?: string[]; // IDs de la tabla envios

  // Control
  estado: ManifestStatus;
  observaciones?: string;

  created_at?: string;
  tenant_id: string;

  // Campos expandidos para UI (Joins)
  conductor_nombre?: string;
  conductor_cedula?: string;
  vehiculo_placa?: string;
  vehiculo_remolque?: string;
  ruta_nombre?: string;
  ruta?: Route;
  conductor?: Driver;
  vehiculo?: Vehicle;
}

export type ManifestFormData = Omit<
  Manifest,
  | "id"
  | "created_at"
  | "numero_manifiesto"
  | "conductor_nombre"
  | "conductor_cedula"
  | "vehiculo_placa"
  | "vehiculo_remolque"
  | "ruta_nombre"
  | "rndc_estado"
  | "rndc_numero_autorizacion"
  | "rndc_fecha_autorizacion"
  | "tenant_id"
  | "ruta"
>;
