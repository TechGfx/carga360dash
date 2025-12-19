
export type RemesaStatus = 'pendiente' | 'recolectado' | 'en_bodega' | 'en_transito' | 'entregado' | 'novedad' | 'anulada';

// RNDC Enums
export type RndcNaturaleza = 'G' | 'P' | 'R' | 'E' | 'C'; // General, Peligrosa, Refrigerada, Extradimensionada, Ganado
export type RndcEmpaque = '10' | '11' | '12' | '13' | '14' | '15' | '16' | '17'; // 10=Caja, etc.
export type RndcUnidad = '1' | '2'; // 1=Kg, 2=Galones

export interface Remesa {
  id: string;
  consecutivo: string; // CONSECUTIVOREMESA
  
  // 1. ACTORES
  remitente_tipo_id: 'C' | 'N'; // C=Cedula, N=Nit
  remitente_id: string;
  remitente_nombre: string; // Para UI
  remitente_sede: string; // CODSEDEREMITENTE (default 1)
  
  destinatario_tipo_id: 'C' | 'N';
  destinatario_id: string;
  destinatario_nombre: string; // Para UI
  destinatario_sede: string; // CODSEDEDESTINATARIO (default 1)
  
  ciudad_origen: string; // UI Mapping -> Divipola
  ciudad_destino: string; // UI Mapping -> Divipola
  direccion_entrega: string;

  // 2. CARGA
  naturaleza_carga: RndcNaturaleza;
  descripcion_producto: string; // DESCRIPCIONCORTAPRODUCTO
  codigo_producto: string; // MERCANCIAREMESA (STCC)
  cantidad: number; // CANTIDADCARGADA
  unidad_medida: RndcUnidad;
  tipo_empaque: RndcEmpaque;
  peso_bultos?: number;
  
  // 3. LOGISTICA Y SEGURO
  horas_pacto_carga: number;
  minutos_pacto_carga: number;
  horas_pacto_descargue: number;
  minutos_pacto_descargue: number;
  
  dueno_poliza: 'E' | 'R' | 'D'; // Empresa, Remitente, Dueño
  num_poliza: string;
  compania_seguro: string;
  vencimiento_poliza: string;

  // CONTROL
  estado: RemesaStatus;
  valor_declarado: number;
  
  // RNDC RETURN FIELDS
  rndc_estado?: 'pendiente' | 'autorizado' | 'rechazado';
  rndc_numero_radicado?: string;
  rndc_fecha_autorizacion?: string;
  
  created_at?: string;
}

export type RemesaFormData = Omit<Remesa, 'id' | 'created_at' | 'rndc_estado' | 'rndc_numero_radicado' | 'rndc_fecha_autorizacion' | 'consecutivo'> & {
  consecutivo?: string;
};