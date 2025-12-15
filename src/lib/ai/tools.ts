
import { FunctionDeclaration, Type } from "@google/genai";

// --- VEHICLE TOOLS ---
export const listVehiclesTool: FunctionDeclaration = {
  name: "list_vehicles",
  description: "RETORNA TODA LA FLOTA. Incluye datos completos: ID, Placa, Marca, Modelo, Tipo, Combustible, Capacidad, VENCIMIENTO SOAT, VENCIMIENTO TECNOMECÁNICA, Estado.",
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

export const registerVehicleTool: FunctionDeclaration = {
  name: "register_vehicle",
  description: "Registrar nuevo vehículo en el sistema.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      placa: { type: Type.STRING },
      marca: { type: Type.STRING },
      tipo: { type: Type.STRING },
      modelo: { type: Type.NUMBER },
      capacidad_kg: { type: Type.NUMBER },
      combustible: { type: Type.STRING },
      estado: { type: Type.STRING }
    },
    required: ["placa", "marca", "tipo", "modelo", "capacidad_kg"],
  },
};

// --- DRIVER TOOLS ---
export const listDriversTool: FunctionDeclaration = {
  name: "list_drivers",
  description: "RETORNA TODOS LOS CONDUCTORES. Incluye datos completos: ID, Nombre, Cédula, Teléfono, Licencia, Vencimiento, Estado.",
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

// --- TRACKING & SHIPMENT TOOLS ---
export const getTrackingInfoTool: FunctionDeclaration = {
  name: "get_tracking_info",
  description: "BUSCAR RASTREO PROFUNDO: Ingresa una Guía (Paquetería) o Consecutivo (Remesa). Retorna estado actual, ubicación real (si está en viaje), conductor asignado, vehículo, manifiesto asociado y detalles de la carga.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      identifier: { type: Type.STRING, description: "Número de guía o consecutivo de remesa a buscar." }
    },
    required: ["identifier"]
  }
};

export const listShipmentsTool: FunctionDeclaration = {
  name: "list_shipments", 
  description: "Listar paquetería (envíos pequeños).",
  parameters: { type: Type.OBJECT, properties: {} },
};

export const listRndcRemesasTool: FunctionDeclaration = {
  name: "list_rndc_remesas",
  description: "Listar REMESAS DE CARGA MASIVA (RNDC).",
  parameters: { type: Type.OBJECT, properties: {} },
};

export const updateTrackingStatusTool: FunctionDeclaration = {
  name: "update_tracking_status",
  description: "Actualizar estado de una guía o remesa. Usar para reportar entregas o novedades.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      identifier: { type: Type.STRING, description: "Guía o Consecutivo" },
      new_status: { type: Type.STRING, description: "pendiente, recolectado, en_bodega, en_transito, entregado, novedad" },
      note: { type: Type.STRING }
    },
    required: ["identifier", "new_status"]
  }
};

export const createRemesaTool: FunctionDeclaration = {
  name: "create_shipment",
  description: "Crear un envío de paquetería rápida.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      remitente_nombre: { type: Type.STRING },
      destinatario_nombre: { type: Type.STRING },
      ciudad_origen: { type: Type.STRING },
      ciudad_destino: { type: Type.STRING },
      direccion_entrega: { type: Type.STRING },
      descripcion_producto: { type: Type.STRING },
      cantidad: { type: Type.NUMBER },
      valor_declarado: { type: Type.NUMBER }
    },
    required: ["remitente_nombre", "destinatario_nombre", "ciudad_origen", "ciudad_destino", "descripcion_producto"],
  },
};

// --- ROUTE TOOLS ---
export const listRoutesTool: FunctionDeclaration = {
  name: "list_routes",
  description: "Listar rutas logísticas. Incluye: ID, Origen, Destino, Distancia, Tiempo, Costo.",
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

// --- MANIFEST TOOLS ---
export const listManifestsTool: FunctionDeclaration = {
  name: "list_manifests",
  description: "Listar Manifiestos de Carga. Incluye: Número, Estado, Conductor, Vehículo, Flete, Saldo.",
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

export const createManifestTool: FunctionDeclaration = {
  name: "create_manifest",
  description: "Crear un nuevo Manifiesto. Debes tener los IDs de conductor, vehículo y ruta (puedes consultarlos con list_drivers, list_vehicles, etc).",
  parameters: {
    type: Type.OBJECT,
    properties: {
      conductor_id: { type: Type.STRING },
      vehiculo_id: { type: Type.STRING },
      ruta_id: { type: Type.STRING },
      fecha_emision: { type: Type.STRING, description: "YYYY-MM-DD" },
      valor_flete: { type: Type.NUMBER },
      titular_nombre: { type: Type.STRING },
      titular_cedula: { type: Type.STRING },
      observaciones: { type: Type.STRING }
    },
    required: ["conductor_id", "vehiculo_id", "ruta_id", "fecha_emision", "titular_nombre"]
  }
};

// --- MAINTENANCE TOOLS ---
export const listMaintenanceTool: FunctionDeclaration = {
  name: "list_maintenance",
  description: "Listar registros de Mantenimiento.",
  parameters: { type: Type.OBJECT, properties: {} },
};

// --- COMPLIANCE TOOLS (LA/FT) ---
export const listComplianceChecksTool: FunctionDeclaration = {
  name: "list_compliance_checks",
  description: "Listar validaciones de seguridad y antecedentes (LA/FT). Útil para verificar si una persona (ej: Pablo E.) o vehículo tiene reportes negativos, bloqueos o coincidencias en listas restrictivas.",
  parameters: { type: Type.OBJECT, properties: {} },
};

// --- COSTS TOOLS ---
export const listFuelRecordsTool: FunctionDeclaration = {
  name: "list_fuel_records",
  description: "Listar registros de consumo de combustible. Retorna precio por galón, costos totales, fechas y estaciones de servicio para análisis financiero.",
  parameters: { type: Type.OBJECT, properties: {} },
};

// --- NEW: INVOICING & WALLET TOOLS ---
export const listInvoicesTool: FunctionDeclaration = {
  name: "list_invoices",
  description: "Listar facturas electrónicas. Muestra estado DIAN (validada, rechazada), cliente, montos y fechas de vencimiento.",
  parameters: { type: Type.OBJECT, properties: {} },
};

export const getWalletSummaryTool: FunctionDeclaration = {
  name: "get_wallet_summary",
  description: "Obtener resumen de Cartera y Recaudo. Muestra saldos por cliente, facturas vencidas y riesgo de cartera.",
  parameters: { type: Type.OBJECT, properties: {} },
};

// --- NEW: HR TOOLS ---
export const listEmployeesTool: FunctionDeclaration = {
  name: "list_employees",
  description: "Listar empleados activos, cargos y salarios.",
  parameters: { type: Type.OBJECT, properties: {} },
};

export const listPayrollTool: FunctionDeclaration = {
  name: "list_payroll",
  description: "Ver historial de nómina electrónica y desprendibles de pago recientes.",
  parameters: { type: Type.OBJECT, properties: {} },
};

export const toolsDef = [
  listVehiclesTool,
  registerVehicleTool,
  listDriversTool,
  getTrackingInfoTool,
  listShipmentsTool,
  listRndcRemesasTool,
  updateTrackingStatusTool,
  createRemesaTool,
  listRoutesTool,
  listManifestsTool,
  createManifestTool,
  listMaintenanceTool,
  listComplianceChecksTool, 
  listFuelRecordsTool,
  listInvoicesTool, // NEW
  getWalletSummaryTool, // NEW
  listEmployeesTool, // NEW
  listPayrollTool // NEW
];
