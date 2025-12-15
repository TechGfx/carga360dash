
import { Shipment } from "../types/shipment";

export const mockShipments: Shipment[] = [
  {
    id: "1",
    guia: "GUIA-1001",
    cliente_remitente: "Comercializadora ABC",
    cliente_destinatario: "Juan Perez",
    ciudad_origen: "Medellín",
    ciudad_destino: "Bogotá",
    direccion_entrega: "Cra 15 # 100-20",
    descripcion: "Cajas de repuestos automotrices",
    peso_kg: 150,
    valor_declarado: 5000000,
    estado: "en_transito",
    created_at: "2023-10-20T10:00:00Z"
  },
  {
    id: "2",
    guia: "GUIA-1002",
    cliente_remitente: "Textiles S.A.",
    cliente_destinatario: "Moda Global",
    ciudad_origen: "Medellín",
    ciudad_destino: "Cali",
    direccion_entrega: "Av Sexta # 22N-10",
    descripcion: "Rollos de tela algodón",
    peso_kg: 500,
    valor_declarado: 12000000,
    estado: "pendiente",
    created_at: "2023-10-21T09:30:00Z"
  },
  {
    id: "3",
    guia: "GUIA-1003",
    cliente_remitente: "Ferretería Central",
    cliente_destinatario: "Constructora El Sol",
    ciudad_origen: "Bogotá",
    ciudad_destino: "Barranquilla",
    direccion_entrega: "Calle 72 # 45-10",
    descripcion: "Herramienta menor",
    peso_kg: 80,
    valor_declarado: 2500000,
    estado: "entregado",
    created_at: "2023-10-18T14:15:00Z"
  }
];
