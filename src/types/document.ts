// src/types/document.ts

// Corresponds to 'entidad_tipo' enum
export const ENTIDAD_TIPOS = [
  'vehiculo',
  'conductor',
  'empresa',
  'carga',
] as const;
export type EntidadTipo = typeof ENTIDAD_TIPOS[number];

// Corresponds to 'fuente_verificacion' enum
export const FUENTE_VERIFICACION = [
  'manual',
  'api_runt',
  'api_simit',
  'soap_proveedor_x',
  'otro',
] as const;
export type FuenteVerificacion = typeof FUENTE_VERIFICACION[number];

// Corresponds to 'estado_verificacion_documento' enum
export const ESTADO_VERIFICACION_DOCUMENTO = [
  'valido',
  'proximo_a_vencer',
  'vencido',
  'no_verificable',
  'observacion',
  'pendiente',
] as const;
export type EstadoVerificacionDocumento = typeof ESTADO_VERIFICACION_DOCUMENTO[number];

// Main type for a Documento, mapping to the 'documentos' table
export interface Documento {
  id: string; // uuid
  nombre_documento: string;
  entidad_tipo: EntidadTipo;
  entidad_id: string; // uuid
  fecha_emision?: string | null; // ISO 8601 string
  fecha_vencimiento?: string | null; // ISO 8601 string
  storage_path?: string | null;
  metadata_externa?: Record<string, any> | null; // jsonb
  created_at: string; // ISO 8601 string
  updated_at: string; // ISO 8601 string
  // This field will likely be joined from 'documento_validaciones'
  latest_validation?: DocumentoValidacion | null;
}

// Type for a DocumentoValidacion, mapping to the 'documento_validaciones' table
export interface DocumentoValidacion {
  id: string; // uuid
  documento_id: string; // uuid
  fecha_verificacion: string; // ISO 8601 string
  fuente_verificacion: FuenteVerificacion;
  estado_verificacion: EstadoVerificacionDocumento;
  resultado_verificacion?: Record<string, any> | null; // jsonb
  verificado_por?: string | null; // uuid of a user
}
