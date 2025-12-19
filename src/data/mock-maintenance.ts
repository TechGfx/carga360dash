
import { MaintenanceRecord } from "../types/maintenance";

export const mockMaintenance: MaintenanceRecord[] = [
  {
    id: "1",
    vehiculo_id: "1",
    vehiculo_placa: "WXZ-123",
    fecha_entrada: "2024-03-10",
    fecha_salida: "2024-03-11",
    tipo: "aceite",
    descripcion: "Cambio de aceite y filtros motor",
    taller_proveedor: "Lubricantes El Paisa",
    costo_total: 450000,
    kilometraje_actual: 150000,
    estado: "finalizado",
    factura_ref: "FAC-9090"
  },
  {
    id: "2",
    vehiculo_id: "2",
    vehiculo_placa: "EQR-987",
    fecha_entrada: "2024-03-15",
    tipo: "correctivo",
    descripcion: "Falla en sistema de frenos de aire",
    taller_proveedor: "Frenos y Partes SAS",
    costo_total: 2100000,
    kilometraje_actual: 280000,
    estado: "en_proceso",
    factura_ref: "PENDIENTE"
  },
  {
    id: "3",
    vehiculo_id: "5",
    vehiculo_placa: "JJL-555",
    fecha_entrada: "2024-03-25",
    tipo: "preventivo",
    descripcion: "Alineación y balanceo general",
    taller_proveedor: "Serviteca La 33",
    costo_total: 320000,
    kilometraje_actual: 95000,
    estado: "programado"
  },
  {
    id: "4",
    vehiculo_id: "3",
    vehiculo_placa: "TPL-456",
    fecha_entrada: "2024-02-20",
    fecha_salida: "2024-02-20",
    tipo: "llantas",
    descripcion: "Cambio de 2 llantas traseras",
    taller_proveedor: "Mundo Llantas",
    costo_total: 1800000,
    kilometraje_actual: 110000,
    estado: "finalizado",
    factura_ref: "FE-12345"
  }
];
