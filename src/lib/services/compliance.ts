
import { createClient } from '../supabase';
import { RiskCheck, RiskFactor, UiafReport } from '../../types/compliance';
import { mockRiskChecks, mockRiskFactors, mockUiafReports } from '../../data/mock-compliance';

// --- MOCKS EXTENDIDOS PARA PRUEBAS DE BLOQUEO ---
const extendedMockChecks: RiskCheck[] = [
  ...mockRiskChecks,
  {
    id: "CHK-BLOCK-01",
    entity_type: "conductor",
    entity_id: "888",
    entity_name: "Pablo E. (Simulación)",
    entity_doc: "88888888", // Cédula para probar bloqueo
    check_date: "2024-03-23T08:00:00",
    risk_level: "critico",
    status: "rechazado",
    lists_checked: ["OFAC", "Interpol"],
    matches_found: "Coincidencia exacta en Lista Clinton",
    reviewer_name: "Oficial Cumplimiento"
  },
  {
    id: "CHK-BLOCK-02",
    entity_type: "vehiculo",
    entity_id: "V-666",
    entity_name: "Transportes Fantasma",
    entity_doc: "BAD-666", // Placa para probar bloqueo
    check_date: "2024-03-23T08:00:00",
    risk_level: "alto",
    status: "rechazado",
    lists_checked: ["Policía Nacional"],
    matches_found: "Vehículo reportado por estupefacientes",
    reviewer_name: "Oficial Cumplimiento"
  }
];

// --- CHECKS ---
export const getRiskChecks = async () => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('compliance_checks')
      .select('*')
      .order('check_date', { ascending: false });
    if (error) throw error;
    return data as RiskCheck[];
  } catch (error) {
    return extendedMockChecks;
  }
};

export const createRiskCheck = async (check: any) => {
  // Simulación de validación automática
  await new Promise(r => setTimeout(r, 1500));
  
  // Lógica simple de simulación de riesgo
  let risk: any = 'bajo';
  let status: any = 'aprobado';
  let matches = '';

  // Simulación: Si el nombre contiene 'Pablo' o 'Malo', lo bloquea
  if (check.entity_name.toLowerCase().includes('pablo') || check.entity_doc.includes('666')) {
      risk = 'critico';
      status = 'rechazado';
      matches = 'ALERTA AUTOMÁTICA: Coincidencia en Listas Restrictivas Internacionales';
  }

  const newCheck = {
      ...check,
      id: `CHK-${Date.now()}`,
      check_date: new Date().toISOString(),
      risk_level: risk,
      status: status,
      matches_found: matches,
      lists_checked: ['OFAC', 'ONU', 'Interpol', 'Policía Nacional', 'Contraloría']
  };
  
  return newCheck as RiskCheck;
};

// --- GATEKEEPER: VERIFICACIÓN DE BLOQUEO (EL TRIGGER LÓGICO) ---
export const verifyEntityStatus = async (docId: string, type: 'conductor' | 'vehiculo' | 'cliente') => {
    const supabase = createClient();
    
    try {
        // 1. Intentar DB Real
        const { data, error } = await supabase
            .from('compliance_checks')
            .select('*')
            .eq('entity_doc', docId) // Buscar por Cédula o Placa
            .eq('entity_type', type)
            .order('check_date', { ascending: false })
            .limit(1)
            .single();

        // Si no hay datos en DB, revisar mocks (para demo)
        if (error || !data) {
            const mockMatch = extendedMockChecks.find(c => c.entity_doc === docId && c.entity_type === type);
            if (mockMatch) return processRiskLogic(mockMatch);
            return { allowed: true }; // Si no existe, se asume limpio (o pendiente de validación)
        }

        return processRiskLogic(data);

    } catch (e) {
        // Fallback a mocks si falla la conexión
        const mockMatch = extendedMockChecks.find(c => c.entity_doc === docId && c.entity_type === type);
        if (mockMatch) return processRiskLogic(mockMatch);
        return { allowed: true };
    }
};

const processRiskLogic = (check: RiskCheck) => {
    // REGLA DE NEGOCIO: Bloquear si es Alto/Crítico o está Rechazado
    if (check.status === 'rechazado' || check.risk_level === 'alto' || check.risk_level === 'critico') {
        return {
            allowed: false,
            reason: `BLOQUEO LA/FT: ${check.entity_type.toUpperCase()} reportado en listas de riesgo. Nivel: ${check.risk_level.toUpperCase()}. Motivo: ${check.matches_found}`
        };
    }
    // REGLA ADICIONAL: Advertencia si es Medio (pero permite pasar)
    if (check.risk_level === 'medio') {
        return { allowed: true, warning: true };
    }
    
    return { allowed: true };
};

// --- RISK FACTORS ---
export const getRiskFactors = async () => {
    return mockRiskFactors;
};

// --- UIAF ---
export const getUiafReports = async () => {
    return mockUiafReports;
};

export const generateUiafReport = async (type: string) => {
    await new Promise(r => setTimeout(r, 2000));
    return {
        id: `REP-${Date.now()}`,
        report_type: type,
        period: new Date().toISOString().slice(0,7),
        generation_date: new Date().toISOString(),
        status: 'generado',
        records_count: Math.floor(Math.random() * 5)
    } as UiafReport;
};
