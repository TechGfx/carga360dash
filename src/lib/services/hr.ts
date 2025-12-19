
import { createClient } from '../supabase';
import { Employee, PayrollRecord, Loan, VacationRequest } from '../../types/hr';
import { mockEmployees, mockPayroll, mockLoans, mockVacations } from '../../data/mock-hr';

// --- EMPLOYEES ---
export const getEmployees = async () => {
  // Simulate DB Fetch
  await new Promise(r => setTimeout(r, 500));
  return mockEmployees;
};

// --- PAYROLL ---
export const getPayrollRecords = async () => {
  await new Promise(r => setTimeout(r, 500));
  return mockPayroll;
};

export const createPayroll = async (period: string) => {
  await new Promise(r => setTimeout(r, 1000));
  // Logic to calculate payroll for all active employees would go here
  return true;
};

export const emitPayrollToDIAN = async (recordId: string) => {
  await new Promise(r => setTimeout(r, 2000)); // Simulate SOAP transmission
  return {
      success: true,
      cune: "cune-" + Math.random().toString(36).substring(7),
      fecha: new Date().toISOString()
  };
};

// --- LOANS & VACATIONS ---
export const getLoans = async () => {
    return mockLoans.map(l => ({
        ...l,
        empleado_nombre: mockEmployees.find(e => e.id === l.empleado_id)?.nombre
    }));
};

export const getVacations = async () => {
    return mockVacations.map(v => ({
        ...v,
        empleado_nombre: mockEmployees.find(e => e.id === v.empleado_id)?.nombre
    }));
};
