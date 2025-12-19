export type RouteStatus = 'activa' | 'inactiva';

export interface Route {
  id: string;
  origen: string;
  destino: string;
  distancia_km: number;
  tiempo_estimado_horas: number;
  costo_base: number;
  estado: RouteStatus;
  created_at?: string;
}

export type RouteFormData = Omit<Route, 'id' | 'created_at'>;

export interface RouteStats {
  totalRoutes: number;
  activeRoutes: number;
}