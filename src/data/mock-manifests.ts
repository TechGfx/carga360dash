<<<<<<< HEAD
=======

>>>>>>> 9512943437e087233e544770178480df0f8c6177
import { Manifest } from "../types/manifest";

export const mockManifests: Manifest[] = [
  {
    id: "102",
<<<<<<< HEAD
    tenant_id: "00000000-0000-0000-0000-000000000001",
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    numero_manifiesto: "MAN-2024-002",
    fecha_emision: "2024-03-18",
    conductor_id: "102", // Antonio Morales
    vehiculo_id: "1",
    ruta_id: "2", // Medellín - Cali
    tipo_operacion: "general",
    naturaleza_carga: "normal",
    descripcion_carga: "Textiles en rollos",
    remitente: "Textiles Fabricato",
    destinatario: "Confecciones Cali",
    valor_flete: 950000,
    valor_anticipo: 400000,
    retencion_fuente: 0,
    retencion_ica: 0,
    valor_neto_pagar: 550000,
    fecha_pago_saldo: "2024-03-20",
    lugar_pago_saldo: "Cali",
    responsable_cargue: "R",
    responsable_descargue: "D",
    titular_nombre: "Antonio Morales",
    titular_cedula: "98765432",
    estado: "cumplido",

    rndc_estado: "autorizado",
    rndc_numero_autorizacion: "897140022",
    rndc_fecha_autorizacion: "2024-03-18 09:30:00",

    observaciones: "Entregado sin novedades.",
    conductor_nombre: "Antonio Morales",
    vehiculo_placa: "WXZ-123",
<<<<<<< HEAD
    ruta_nombre: "Medellín - Cali",
  },
  {
    id: "103",
    tenant_id: "00000000-0000-0000-0000-000000000001",
=======
    ruta_nombre: "Medellín - Cali"
  },
  {
    id: "103",
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    numero_manifiesto: "MAN-2024-003",
    fecha_emision: "2024-03-21",
    conductor_id: "103", // Luis Mora
    vehiculo_id: "3",
    ruta_id: "5", // Medellín - Cartagena
    tipo_operacion: "importacion",
    naturaleza_carga: "normal",
    descripcion_carga: "Repuestos de maquinaria",
    remitente: "Puerto de Cartagena",
    destinatario: "Industrias Medellín",
    valor_flete: 1800000,
    valor_anticipo: 1000000,
    retencion_fuente: 0,
    retencion_ica: 0,
    valor_neto_pagar: 800000,
    fecha_pago_saldo: "2024-03-25",
    lugar_pago_saldo: "Medellín",
    responsable_cargue: "E",
    responsable_descargue: "E",
    titular_nombre: "Luis Mora",
    titular_cedula: "10203040",
    estado: "en_transito", // En tránsito activo
<<<<<<< HEAD

=======
    
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    rndc_estado: "autorizado",
    rndc_numero_autorizacion: "332110055",

    conductor_nombre: "Luis Mora",
    vehiculo_placa: "TPL-456",
<<<<<<< HEAD
    ruta_nombre: "Medellín - Cartagena",
  },
  {
    id: "104",
    tenant_id: "00000000-0000-0000-0000-000000000001",
=======
    ruta_nombre: "Medellín - Cartagena"
  },
  {
    id: "104",
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    numero_manifiesto: "MAN-2024-004",
    fecha_emision: "2024-03-22",
    conductor_id: "104", // Nahuel Fernandez
    vehiculo_id: "4",
    ruta_id: "2",
    tipo_operacion: "urbano",
    naturaleza_carga: "normal",
    descripcion_carga: "Distribución última milla",
    remitente: "CEDI Norte",
    destinatario: "Tiendas del Sur",
    valor_flete: 350000,
    valor_anticipo: 100000,
    retencion_fuente: 0,
    retencion_ica: 0,
    valor_neto_pagar: 250000,
    fecha_pago_saldo: "2024-03-23",
    lugar_pago_saldo: "Medellín",
    responsable_cargue: "E",
    responsable_descargue: "E",
    titular_nombre: "Nahuel Fernandez",
    titular_cedula: "71223344",
    estado: "emitido", // Asignado, listo para cargar
    rndc_estado: "pendiente",
    conductor_nombre: "Nahuel Fernandez",
    vehiculo_placa: "SXM-001",
<<<<<<< HEAD
    ruta_nombre: "Urbano Medellín",
  },
  {
    id: "105",
    tenant_id: "00000000-0000-0000-0000-000000000001",
=======
    ruta_nombre: "Urbano Medellín"
  },
  {
    id: "105",
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    numero_manifiesto: "MAN-2024-005",
    fecha_emision: "2024-03-23",
    conductor_id: "105", // Manuel Estrada
    vehiculo_id: "5",
    ruta_id: "1",
    tipo_operacion: "general",
    naturaleza_carga: "normal",
    descripcion_carga: "Material de construcción",
    remitente: "Cementos del Valle",
    destinatario: "Constructora Bolivar",
    valor_flete: 2200000,
    valor_anticipo: 800000,
    retencion_fuente: 0,
    retencion_ica: 0,
    valor_neto_pagar: 1400000,
    fecha_pago_saldo: "2024-03-25",
    lugar_pago_saldo: "Bogotá",
    responsable_cargue: "R",
    responsable_descargue: "D",
    titular_nombre: "Manuel Estrada",
    titular_cedula: "15556667",
    estado: "en_transito", // En tránsito activo
    rndc_estado: "autorizado",
    conductor_nombre: "Manuel Estrada",
    vehiculo_placa: "JJL-555",
<<<<<<< HEAD
    ruta_nombre: "Cali - Bogotá",
  },
=======
    ruta_nombre: "Cali - Bogotá"
  }
>>>>>>> 9512943437e087233e544770178480df0f8c6177
];
