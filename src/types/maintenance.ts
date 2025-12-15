
export type MaintenanceType = 'preventivo' | 'correctivo' | 'llantas' | 'aceite' | 'lavado' | 'legal';
export type MaintenanceStatus = 'programado' | 'en_proceso' | 'finalizado' | 'cancelado';

export interface MaintenanceRecord {
  id: string;
  vehiculo_id: string; // Relación con Vehículo
  vehiculo_placa?: string; // Para mostrar en tabla
  fecha_entrada: string;
  fecha_salida?: string;
  tipo: MaintenanceType;
  descripcion: string;
  taller_proveedor: string;
  costo_total: number;
  kilometraje_actual: number;
  estado: MaintenanceStatus;
  factura_ref?: string;
  created_at?: string;
}

export type MaintenanceFormData = Omit<MaintenanceRecord, 'id' | 'created_at' | 'vehiculo_placa'>;
