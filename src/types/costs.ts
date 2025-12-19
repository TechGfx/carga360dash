
export type ExpenseType = 'peaje' | 'viatico' | 'parqueadero' | 'lavado_ruta' | 'otro';

export interface FuelRecord {
  id: string;
  vehiculo_id: string;
  vehiculo_placa?: string; // UI Helper
  conductor_id: string;
  conductor_nombre?: string; // UI Helper
  fecha: string;
  galones: number;
  costo_total: number;
  precio_galon: number; // Calculado o ingresado
  kilometraje: number; // Odometer
  estacion_servicio: string;
  full_carga: boolean; // ¿Tanque lleno? Para calcular eficiencia
  created_at?: string;
}

export interface TravelExpense {
  id: string;
  vehiculo_id: string;
  vehiculo_placa?: string;
  conductor_id: string;
  conductor_nombre?: string;
  ruta_id?: string; // Opcional, para atar a una ruta específica
  fecha: string;
  tipo: ExpenseType;
  descripcion: string;
  costo: number;
  soporte_ref?: string; // Número de recibo
  created_at?: string;
}

export interface FuelFormData {
  vehiculo_id: string;
  conductor_id: string;
  fecha: string;
  galones: number;
  costo_total: number;
  kilometraje: number;
  estacion_servicio: string;
  full_carga: boolean;
}

export interface ExpenseFormData {
  vehiculo_id: string;
  conductor_id: string;
  fecha: string;
  tipo: ExpenseType;
  descripcion: string;
  costo: number;
  soporte_ref?: string;
}
