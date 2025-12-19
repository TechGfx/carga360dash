
import { Employee, PayrollRecord, Loan, VacationRequest } from "../types/hr";

export const mockEmployees: Employee[] = [
  {
    id: "1",
    nombre: "Camila Torres",
    cedula: "1010202303",
    cargo: "Analista de Logística",
    salario_base: 2500000,
    tipo_contrato: "indefinido",
    fecha_ingreso: "2022-03-15",
    estado: "activo",
    email: "camila.t@carga360.com"
  },
  {
    id: "2",
    nombre: "Jorge Martinez",
    cedula: "98765432",
    cargo: "Jefe de Patio",
    salario_base: 1800000,
    tipo_contrato: "fijo",
    fecha_ingreso: "2023-01-10",
    estado: "activo",
    email: "jorge.m@carga360.com"
  },
  {
    id: "3",
    nombre: "Ana Maria Lopez",
    cedula: "52333444",
    cargo: "Auxiliar Contable",
    salario_base: 1300000,
    tipo_contrato: "indefinido",
    fecha_ingreso: "2021-06-20",
    estado: "activo",
    email: "contabilidad@carga360.com"
  }
];

export const mockPayroll: PayrollRecord[] = [
  {
    id: "PAY-001",
    empleado_id: "1",
    empleado_nombre: "Camila Torres",
    empleado_cargo: "Analista de Logística",
    periodo: "2024-03",
    devengado: 2620000, // + Aux transporte simulado
    deducciones: 200000, // Salud/Pension
    neto_pagar: 2420000,
    estado: "emitido_dian",
    cune: "cune-sha384-simulated-hash-123456",
    fecha_emision: "2024-03-28T10:00:00"
  },
  {
    id: "PAY-002",
    empleado_id: "2",
    empleado_nombre: "Jorge Martinez",
    empleado_cargo: "Jefe de Patio",
    periodo: "2024-03",
    devengado: 1940000,
    deducciones: 144000,
    neto_pagar: 1796000,
    estado: "liquidado"
  }
];

export const mockLoans: Loan[] = [
  {
    id: "L-01",
    empleado_id: "2",
    monto_total: 1000000,
    saldo_pendiente: 600000,
    cuotas_totales: 5,
    cuotas_pagadas: 2,
    estado: "activo",
    descripcion: "Reparación Motocicleta"
  }
];

export const mockVacations: VacationRequest[] = [
  {
    id: "V-01",
    empleado_id: "1",
    fecha_inicio: "2024-06-15",
    fecha_fin: "2024-06-30",
    dias_habiles: 10,
    estado: "aprobado"
  }
];
