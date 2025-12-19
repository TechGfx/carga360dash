
import { RiskCheck, RiskFactor, UiafReport } from "../types/compliance";

export const mockRiskChecks: RiskCheck[] = [
  {
    id: "CHK-001",
    entity_type: "conductor",
    entity_id: "101",
    entity_name: "Juan Perez",
    entity_doc: "70111222",
    check_date: "2024-03-20T10:00:00",
    risk_level: "bajo",
    status: "aprobado",
    lists_checked: ["OFAC", "ONU", "Policía", "Procuraduría"],
    reviewer_name: "Sistema Automático"
  },
  {
    id: "CHK-002",
    entity_type: "vehiculo",
    entity_id: "V-99",
    entity_name: "Propietario: Carlos M.",
    entity_doc: "EQR-987",
    check_date: "2024-03-18T15:30:00",
    risk_level: "alto",
    status: "rechazado",
    lists_checked: ["OFAC", "Boletín Deudores"],
    matches_found: "Coincidencia en Lista Clinton (Homónimo pendiente verificar)",
    reviewer_name: "Oficial Cumplimiento"
  },
  {
    id: "CHK-003",
    entity_type: "cliente",
    entity_id: "C-55",
    entity_name: "Inversiones El Futuro SAS",
    entity_doc: "901.222.333",
    check_date: "2024-03-22T09:00:00",
    risk_level: "medio",
    status: "pendiente_revision",
    lists_checked: ["Pep's", "Panama Papers"],
    matches_found: "Representante Legal es PEP (Persona Expuesta Políticamente)",
    reviewer_name: "Oficial Cumplimiento"
  }
];

export const mockRiskFactors: RiskFactor[] = [
  {
    id: "RF-01",
    category: "geografico",
    name: "Zona Roja: Urabá Antioqueño",
    description: "Rutas con origen/destino en municipios del Urabá.",
    risk_score: 80,
    active: true
  },
  {
    id: "RF-02",
    category: "producto",
    name: "Precursores Químicos",
    description: "Transporte de sustancias controladas.",
    risk_score: 90,
    active: true
  },
  {
    id: "RF-03",
    category: "contraparte",
    name: "Pago en Efectivo > 10M",
    description: "Clientes que pagan fletes altos en efectivo.",
    risk_score: 60,
    active: true
  }
];

export const mockUiafReports: UiafReport[] = [
  {
    id: "ROS-2024-01",
    report_type: "ROS",
    period: "2024-02",
    generation_date: "2024-03-01",
    status: "enviado",
    records_count: 1
  },
  {
    id: "AUS-2024-01",
    report_type: "Ausencia",
    period: "2024-01",
    generation_date: "2024-02-01",
    status: "enviado",
    records_count: 0
  }
];
