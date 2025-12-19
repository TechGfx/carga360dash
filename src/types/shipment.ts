
export type ShipmentStatus = 'pendiente' | 'recolectado' | 'en_bodega' | 'en_transito' | 'entregado' | 'novedad';

export interface Shipment {
  id: string;
  guia: string; // Número de guía único
  consecutivo_remesa?: string; // Para RNDC
  
  cliente_remitente: string;
  cliente_destinatario: string;
  ciudad_origen: string;
  ciudad_destino: string;
  direccion_entrega: string;
  descripcion: string;
  peso_kg: number;
  valor_declarado: number;
  
  // Datos RNDC
  rndc_estado?: 'pendiente' | 'autorizado' | 'rechazado';
  rndc_numero_radicado?: string;
  rndc_fecha_autorizacion?: string;
  naturaleza_carga?: 'G' | 'P' | 'R' | 'E'; // General, Peligrosa, Refrigerada, etc.
  
  estado: ShipmentStatus;
  created_at: string;
}

export type ShipmentFormData = Omit<Shipment, 'id' | 'created_at' | 'guia' | 'consecutivo_remesa' | 'rndc_estado' | 'rndc_numero_radicado' | 'rndc_fecha_autorizacion'>;
