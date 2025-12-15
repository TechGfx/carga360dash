
export type RiskLevel = 'bajo' | 'medio' | 'alto' | 'critico';
export type CheckStatus = 'aprobado' | 'rechazado' | 'pendiente_revision';
export type EntityType = 'conductor' | 'vehiculo' | 'cliente' | 'proveedor';

export interface RiskCheck {
  id: string;
  entity_type: EntityType;
  entity_id: string;
  entity_name: string; // Nombre del conductor/cliente
  entity_doc: string; // Cédula/NIT
  check_date: string;
  risk_level: RiskLevel;
  status: CheckStatus;
  lists_checked: string[]; // ['OFAC', 'ONU', 'Procuraduria', etc]
  matches_found?: string; // Descripción de coincidencia si hay
  reviewer_name: string; // Oficial de cumplimiento
  proof_file?: string; // Link al PDF de antecedentes
}

export interface RiskFactor {
  id: string;
  category: 'geografico' | 'contraparte' | 'producto' | 'canal';
  name: string;
  description: string;
  risk_score: number; // 1-100
  active: boolean;
}

export interface UiafReport {
  id: string;
  report_type: 'ROS' | 'Ausencia' | 'Transacciones_Efectivo';
  period: string; // YYYY-MM
  generation_date: string;
  status: 'generado' | 'enviado';
  records_count: number;
}
