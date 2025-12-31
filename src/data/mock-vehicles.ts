import { Vehicle } from "../types/vehicle";

export const mockVehicles: Vehicle[] = [
  {
    id: "1",
    placa: "WXZ-123",
    tipo: "turbo",
    combustible: "diesel",
    marca: "Chevrolet",
    modelo: "2022",
    capacidad_kg: 4500,
    vencimiento_soat: "2025-11-15",
    vencimiento_tecnomecanica: "2025-11-15",
    estado: "activo",
    created_at: "2023-01-10T08:00:00Z",
  },
  {
    id: "2",
    placa: "EQR-987",
    placa_remolque: "R-45718", // Ejemplo con remolque
    tipo: "tractomula",
    combustible: "diesel",
    marca: "Kenworth",
    modelo: "2020",
    capacidad_kg: 35000,
    vencimiento_soat: "2024-01-20", // Vencido
    vencimiento_tecnomecanica: "2024-01-20",
    estado: "mantenimiento",
    created_at: "2023-03-05T09:30:00Z",
  },
  {
    id: "3",
    placa: "TPL-456",
    tipo: "sencillo",
    combustible: "diesel",
    marca: "International",
    modelo: "2023",
    capacidad_kg: 10000,
    vencimiento_soat: "2025-08-10",
    vencimiento_tecnomecanica: "2025-08-10",
    estado: "en_ruta",
    created_at: "2023-05-12T14:15:00Z",
  },
  {
    id: "4",
    placa: "SXM-001",
    tipo: "mini_van",
    combustible: "gas",
    marca: "Renault",
    modelo: "2024",
    capacidad_kg: 1500,
    vencimiento_soat: "2026-02-01",
    vencimiento_tecnomecanica: "2026-02-01",
    estado: "activo",
    created_at: "2023-08-20T11:00:00Z",
  },
  {
    id: "5",
    placa: "JJL-555",
    tipo: "doble_troque",
    combustible: "diesel",
    marca: "Freightliner",
    modelo: "2019",
    capacidad_kg: 18000,
    vencimiento_soat: new Date(Date.now() + 86400000 * 15)
      .toISOString()
      .split("T")[0], // Vence en 15 días
    vencimiento_tecnomecanica: "2025-05-20",
    estado: "activo",
    created_at: "2023-02-15T10:00:00Z",
  },
  {
    id: "6",
    placa: "YTF-181",
    tipo: "turbo",
    combustible: "diesel",
    marca: "Chevrolet",
    modelo: "2025",
    capacidad_kg: 9000,
    vencimiento_soat: new Date(Date.now() + 86400000 * 30)
      .toISOString()
      .split("T")[0], // Vence en 15 días
    vencimiento_tecnomecanica: "2025-12-25",
    estado: "activo",
    created_at: "2023-02-15T10:00:00Z",
  },
];
