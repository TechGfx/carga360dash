
import { FuelRecord, TravelExpense } from "../types/costs";

export const mockFuel: FuelRecord[] = [
  {
    id: "F-001",
    vehiculo_id: "1",
    vehiculo_placa: "WXZ-123",
    conductor_id: "101",
    conductor_nombre: "Juan Perez",
    fecha: "2024-03-20",
    galones: 45,
    costo_total: 450000,
    precio_galon: 10000,
    kilometraje: 150500,
    estacion_servicio: "Terpel La 80",
    full_carga: true
  },
  {
    id: "F-002",
    vehiculo_id: "2",
    vehiculo_placa: "EQR-987",
    conductor_id: "102",
    conductor_nombre: "Antonio Morales",
    fecha: "2024-03-21",
    galones: 120,
    costo_total: 1180000,
    precio_galon: 9833,
    kilometraje: 280100,
    estacion_servicio: "Primax Ruta del Sol",
    full_carga: true
  }
];

export const mockExpenses: TravelExpense[] = [
  {
    id: "E-001",
    vehiculo_id: "1",
    vehiculo_placa: "WXZ-123",
    conductor_id: "101",
    conductor_nombre: "Juan Perez",
    fecha: "2024-03-20",
    tipo: "peaje",
    descripcion: "Peaje Cocorná",
    costo: 18500,
    soporte_ref: "TIC-9988"
  },
  {
    id: "E-002",
    vehiculo_id: "1",
    vehiculo_placa: "WXZ-123",
    conductor_id: "101",
    conductor_nombre: "Juan Perez",
    fecha: "2024-03-20",
    tipo: "viatico",
    descripcion: "Almuerzo Conductor",
    costo: 25000,
    soporte_ref: "FAC-123"
  }
];
