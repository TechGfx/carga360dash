
import { createClient } from '../supabase';
import { Driver, DriverFormData } from '../../types/driver';
import { verifyEntityStatus } from './compliance';

export const getDrivers = async () => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('conductores')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Driver[];
};

export const createDriver = async (driver: DriverFormData) => {
  // 1. TRIGGER DE SEGURIDAD (LA/FT)
  console.log("Verificando antecedentes LA/FT...");
  const securityCheck = await verifyEntityStatus(driver.cedula, 'conductor');
  
  if (!securityCheck.allowed) {
      throw new Error(securityCheck.reason);
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from('conductores')
    .insert([driver])
    .select()
    .single();

  if (error) throw error;
  return data as Driver;
};

export const updateDriver = async (id: string, driver: Partial<DriverFormData>) => {
  // También verificamos al actualizar, por si cambian la cédula a una reportada
  if (driver.cedula) {
      const securityCheck = await verifyEntityStatus(driver.cedula, 'conductor');
      if (!securityCheck.allowed) throw new Error(securityCheck.reason);
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from('conductores')
    .update(driver)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Driver;
};

export const deleteDriver = async (id: string) => {
  const supabase = createClient();
  const { error } = await supabase
    .from('conductores')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
};
