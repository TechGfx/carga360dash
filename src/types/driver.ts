export type DriverStatus = 'activo' | 'inactivo' | 'en_ruta' | 'mantenimiento';

export interface Driver {
  id: string;
  nombre: string;
  cedula: string;
  telefono: string;
  licencia: string;
  categoria_licencia: string;
  vencimiento_licencia: string; // ISO Date YYYY-MM-DD
  estado: DriverStatus;
  created_at?: string;
  // Extended fields for dashboard display/mocking
  vehiculo?: string;
  rating?: number;
  email?: string;
  location?: {
    lat: number;
    lng: number;
    lastUpdated?: string;
  };
<<<<<<< HEAD
  // Vehicle info from join (for monitor display)
  vehiculo_placa?: string;
  vehiculo_marca?: string;
  vehiculo_modelo?: number;
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
}

export type DriverFormData = Omit<Driver, 'id' | 'created_at' | 'location'>;

export interface DriverStats {
  totalRoutes: number;
  totalDistance: number; // in km
  averageRating: number;
}