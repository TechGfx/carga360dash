
import { Driver } from "../types/driver";

export const mockDrivers: Driver[] = [
  {
    id: "101",
    nombre: "Juan Perez",
    email: "juan.perez@carga360.com",
    telefono: "300 123 4567",
    cedula: "70111222",
    licencia: "C3-70111222",
    categoria_licencia: "C3",
    vencimiento_licencia: "2026-05-20",
    estado: "activo", 
    vehiculo: "Kenworth T800",
    rating: 4.9,
    created_at: "2023-01-15T10:00:00Z",
    location: {
        lat: 6.2518, 
        lng: -75.5636, 
        lastUpdated: "Disponible - Patio Central"
    }
  },
  {
    id: "102",
    nombre: "Antonio Morales",
    email: "antonio.m@carga360.com",
    telefono: "310 987 6543",
    cedula: "98765432",
    licencia: "C2-98765432",
    categoria_licencia: "C2",
    vencimiento_licencia: "2025-11-15",
    estado: "activo",
    vehiculo: "Turbo NPR",
    rating: 4.5,
    created_at: "2023-03-22T08:30:00Z",
    location: {
        lat: 6.1700, // Itagüí (Zona Industrial)
        lng: -75.6050, 
        lastUpdated: "En cargue - Mayorista"
    }
  },
  {
    id: "103",
    nombre: "Luis Mora",
    email: "luis.mora@carga360.com",
    telefono: "320 555 1122",
    cedula: "10203040",
    licencia: "C2-10203040",
    categoria_licencia: "C2",
    vencimiento_licencia: "2024-08-10",
    estado: "en_ruta",
    vehiculo: "Foton Aumark",
    rating: 4.8,
    created_at: "2023-06-10T09:15:00Z",
    location: {
        lat: 6.2486, // La Candelaria (Centro Medellín)
        lng: -75.5712, 
        lastUpdated: "Descargando - Sector Hueco"
    }
  },
  {
    id: "104",
    nombre: "Nahuel Fernandez",
    email: "nahuel.f@carga360.com",
    telefono: "301 222 3344",
    cedula: "71223344",
    licencia: "C3-71223344",
    categoria_licencia: "C3",
    vencimiento_licencia: "2025-02-28",
    estado: "mantenimiento",
    vehiculo: "International WorkStar",
    rating: 4.7,
    created_at: "2023-08-05T14:20:00Z",
    location: {
        lat: 6.1775, // Viva Envigado
        lng: -75.5925, 
        lastUpdated: "Pausa activa - Taller"
    }
  },
  {
    id: "105",
    nombre: "Manuel Estrada",
    email: "manuel.e@carga360.com",
    telefono: "311 444 5566",
    cedula: "15556667",
    licencia: "C3-15556667",
    categoria_licencia: "C3",
    vencimiento_licencia: "2024-12-05",
    estado: "en_ruta",
    vehiculo: "Chevrolet NHR",
    rating: 4.6,
    created_at: "2023-11-12T11:00:00Z",
    location: {
        lat: 6.3373, // Bello (Niquía)
        lng: -75.5586, 
        lastUpdated: "En tránsito - Peajito"
    }
  }
];
