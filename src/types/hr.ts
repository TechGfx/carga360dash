
export type ContractType = 'indefinido' | 'fijo' | 'obra_labor' | 'prestacion_servicios';
export type PayrollStatus = 'borrador' | 'liquidado' | 'emitido_dian';

export interface Employee {
  id: string;
  nombre: string;
  cedula: string;
  cargo: string;
  salario_base: number;
  tipo_contrato: ContractType;
  fecha_ingreso: string;
  estado: 'activo' | 'inactivo';
  email: string;
}

export interface PayrollRecord {
  id: string;
  empleado_id: string;
  periodo: string; // YYYY-MM
  devengado: number;
  deducciones: number;
  neto_pagar: number;
  estado: PayrollStatus;
  
  // DIAN Fields
  cune?: string; // Código Único de Nómina Electrónica
  fecha_emision?: string;
  
  // UI Helper
  empleado_nombre?: string;
  empleado_cargo?: string;
}

export interface Loan {
  id: string;
  empleado_id: string;
  monto_total: number;
  saldo_pendiente: number;
  cuotas_totales: number;
  cuotas_pagadas: number;
  estado: 'activo' | 'pagado';
  descripcion: string;
}

export interface VacationRequest {
  id: string;
  empleado_id: string;
  fecha_inicio: string;
  fecha_fin: string;
  dias_habiles: number;
  estado: 'pendiente' | 'aprobado' | 'disfrutado' | 'rechazado';
}
