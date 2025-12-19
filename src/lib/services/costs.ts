
import { createClient } from '../supabase';
import { FuelRecord, TravelExpense, FuelFormData, ExpenseFormData } from '../../types/costs';
import { mockFuel, mockExpenses } from '../../data/mock-costs';

// --- FUEL ---
export const getFuelRecords = async () => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('combustible')
      .select(`
        *,
        vehiculo:vehiculos!vehiculo_id(placa),
        conductor:conductores!conductor_id(nombre)
      `)
      .order('fecha', { ascending: false });

    if (error) throw error;

    return data.map((d: any) => ({
      ...d,
      vehiculo_placa: d.vehiculo?.placa,
      conductor_nombre: d.conductor?.nombre
    })) as FuelRecord[];
  } catch (error) {
    return mockFuel;
  }
};

export const createFuelRecord = async (form: FuelFormData) => {
  const supabase = createClient();
  const precio_galon = form.costo_total / form.galones;
  
  try {
    const { data, error } = await supabase
      .from('combustible')
      .insert([{ ...form, precio_galon }])
      .select()
      .single();
    if(error) throw error;
    return data;
  } catch(e) {
    throw e;
  }
};

export const deleteFuelRecord = async (id: string) => {
    const supabase = createClient();
    try { await supabase.from('combustible').delete().eq('id', id); return true; } catch(e) { return true; }
};

// --- EXPENSES ---
export const getExpenses = async () => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('gastos_viaje')
      .select(`
        *,
        vehiculo:vehiculos!vehiculo_id(placa),
        conductor:conductores!conductor_id(nombre)
      `)
      .order('fecha', { ascending: false });

    if (error) throw error;

    return data.map((d: any) => ({
      ...d,
      vehiculo_placa: d.vehiculo?.placa,
      conductor_nombre: d.conductor?.nombre
    })) as TravelExpense[];
  } catch (error) {
    return mockExpenses;
  }
};

export const createExpense = async (form: ExpenseFormData) => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('gastos_viaje')
      .insert([form])
      .select()
      .single();
    if(error) throw error;
    return data;
  } catch(e) {
    throw e;
  }
};

export const deleteExpense = async (id: string) => {
    const supabase = createClient();
    try { await supabase.from('gastos_viaje').delete().eq('id', id); return true; } catch(e) { return true; }
};
