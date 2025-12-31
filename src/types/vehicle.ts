export type VehicleStatus = "activo" | "inactivo" | "mantenimiento" | "en_ruta";
export type VehicleType =
  | "turbo"
  | "sencillo"
  | "doble_troque"
  | "tractomula"
  | "mini_van";
export type VehicleFuel = "corriente" | "diesel" | "gas";

export interface Vehicle {
  id: string;
  placa: string;
  placa_remolque?: string | null;
  tipo: VehicleType;
  combustible: VehicleFuel;
  marca: string;
  modelo: string; // Ej: "T800" o "2022"
  capacidad_kg: number;
  vencimiento_soat: string; // ISO Date YYYY-MM-DD
  vencimiento_tecnomecanica: string; // ISO Date YYYY-MM-DD
  estado: VehicleStatus;

  // RNDC Status
  rndc_registrado?: boolean;
  rndc_fecha_registro?: string;

  created_at?: string;
}

export type VehicleFormData = Omit<
  Vehicle,
  "id" | "created_at" | "rndc_registrado" | "rndc_fecha_registro"
>;
