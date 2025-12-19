
import { createClient } from '../supabase';
import { MaintenanceRecord, MaintenanceFormData } from '../../types/maintenance';
import { mockMaintenance } from '../../data/mock-maintenance';

// --- SAFE MODE: MANUAL JOINS ---
// Este enfoque evita el error PGRST201 realizando consultas separadas 
// y uniendo los datos en Javascript. Es milisegundos más lento pero 100% robusto.

export const getMaintenanceRecords = async () => {
  const supabase = createClient();
  try {
    // 1. Obtener mantenimientos (sin relaciones)
    const { data: records, error: recordsError } = await supabase
      .from('mantenimientos')
      .select('*')
      .order('fecha_entrada', { ascending: false });

    if (recordsError) throw recordsError;

    // 2. Obtener vehículos (solo id y placa) para el mapeo
    // Si hay muchos registros, esto se podría optimizar filtrando con 'in', 
    // pero para este dashboard está perfecto.
    const { data: vehicles } = await supabase
      .from('vehiculos')
      .select('id, placa');

    // 3. Unir datos manualmente
    const joinedData = records.map((record: any) => {
        const vehicle = vehicles?.find((v: any) => v.id === record.vehiculo_id);
        return {
            ...record,
            vehiculo_placa: vehicle ? vehicle.placa : 'Vehículo Eliminado'
        };
    });

    return joinedData as MaintenanceRecord[];

  } catch (error) {
    console.warn("Error fetching maintenance (using mocks):", error);
    return mockMaintenance;
  }
};

export const createMaintenance = async (record: MaintenanceFormData) => {
  const supabase = createClient();

  try {
      // 1. Insertar registro PURO (sin selects con joins)
      const { data, error } = await supabase
        .from('mantenimientos')
        .insert([record])
        .select()
        .single();

      if (error) throw error;
      
      // 2. Buscar placa del vehículo por separado para devolver el objeto completo a la UI
      let vehiculo_placa = 'Desconocido';
      if (data.vehiculo_id) {
          const { data: vData } = await supabase
              .from('vehiculos')
              .select('placa')
              .eq('id', data.vehiculo_id)
              .single();
          
          if (vData) vehiculo_placa = vData.placa;
      }
      
      return { ...data, vehiculo_placa } as MaintenanceRecord;

  } catch (error: any) {
      console.error("Error creating maintenance:", error);
      throw error; 
  }
};

export const updateMaintenance = async (id: string, record: Partial<MaintenanceFormData>) => {
  const supabase = createClient();

  // Mock Check
  if (!id.includes('-') && id.length < 5) return { id, ...record } as MaintenanceRecord;

  try {
      // 1. Update puro
      const { data, error } = await supabase
        .from('mantenimientos')
        .update(record)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      // 2. Fetch placa
      let vehiculo_placa = 'Desconocido';
      if (data.vehiculo_id) {
            const { data: vData } = await supabase
                .from('vehiculos')
                .select('placa')
                .eq('id', data.vehiculo_id)
                .single();
            if (vData) vehiculo_placa = vData.placa;
      }
      
      return { ...data, vehiculo_placa } as MaintenanceRecord;
  } catch (error) {
      console.error("Error updating maintenance:", error);
      throw error;
  }
};

export const deleteMaintenance = async (id: string) => {
  const supabase = createClient();

  // Mock Check
  if (!id.includes('-') && id.length < 5) return true;

  const { error } = await supabase
    .from('mantenimientos')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
};
