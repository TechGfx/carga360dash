<<<<<<< HEAD
// src/lib/services/vehicles.ts
import { createClient } from "../supabase";
import type { Vehicle } from "@/types/vehicle";

/**
 * Fetches all vehicles for the current user's tenant.
 * @returns A promise that resolves to an array of vehicles.
 */
export async function getVehicles(): Promise<Vehicle[]> {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    console.warn("No active session to fetch vehicles.");
    return [];
  }

  // In a multi-tenant app, vehicles would be linked to a tenant.
  // We fetch the user's profile to get their tenant_id.
  const { data: profile } = await supabase
    .from("profiles")
    .select("tenant_id")
    .eq("id", session.user.id)
    .single();
  const tenantId = profile?.tenant_id;
  if (!tenantId) {
    console.warn("Could not determine tenant ID for the current user.");
    return [];
  }

  try {
    // This assumes a 'tenant_id' column exists on the 'vehiculos' table.
    const { data, error } = await supabase
      .from("vehiculos")
      .select("*")
      .eq("tenant_id", tenantId)
      .order("placa", { ascending: true });

    if (error) {
      console.error("Error fetching vehicles:", error);
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error(
      "An unexpected error occurred while fetching vehicles:",
      error,
    );
    return [];
  }
=======

import { createClient } from '../supabase';
import { Vehicle, VehicleFormData } from '../../types/vehicle';
import { generateVehicleXML } from '../rndc/xml-templates';
import { mockVehicles } from '../../data/mock-vehicles';
import { createMaintenance, updateMaintenance } from './maintenance';
import { verifyEntityStatus } from './compliance'; // Import Gatekeeper

export const getVehicles = async () => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('vehiculos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Vehicle[];
  } catch (error) {
    console.warn("Backend offline (Vehicles). Using Static Mocks.");
    return mockVehicles; 
  }
};

export const createVehicle = async (vehicle: VehicleFormData) => {
  // 1. TRIGGER DE SEGURIDAD (LA/FT)
  console.log("Verificando antecedentes vehículo...");
  const securityCheck = await verifyEntityStatus(vehicle.placa, 'vehiculo');
  
  if (!securityCheck.allowed) {
      throw new Error(securityCheck.reason);
  }

  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('vehiculos')
      .insert([vehicle])
      .select()
      .single();

    if (error) throw error;

    // --- SYNC LOGIC: AUTO-CREATE MAINTENANCE ---
    if (data.estado === 'mantenimiento') {
        await syncMaintenanceFromVehicle(data.id, 'mantenimiento', data.placa);
    }

    return data as Vehicle;
  } catch (error: any) {
    console.error("Error creating vehicle in DB:", error.message);
    throw error;
  }
};

export const updateVehicle = async (id: string, vehicle: Partial<VehicleFormData>) => {
  // Verificar si cambia la placa (poco probable, pero seguro)
  if (vehicle.placa) {
      const securityCheck = await verifyEntityStatus(vehicle.placa, 'vehiculo');
      if (!securityCheck.allowed) throw new Error(securityCheck.reason);
  }

  const supabase = createClient();
  
  if (!id.includes('-') && id.length < 5) {
      console.log("Mock update simulated");
      return { id, ...vehicle } as Vehicle;
  }

  try {
    const { data, error } = await supabase
      .from('vehiculos')
      .update(vehicle)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    // --- SYNC LOGIC: STATE CHANGE ---
    if (vehicle.estado) {
        await syncMaintenanceFromVehicle(data.id, vehicle.estado, data.placa);
    }

    return data as Vehicle;
  } catch (error) {
    console.error("Update failed:", error);
    throw error;
  }
};

export const deleteVehicle = async (id: string) => {
  const supabase = createClient();
  
  if (!id.includes('-') && id.length < 5) return true;

  try {
    const { error } = await supabase.from('vehiculos').delete().eq('id', id);
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("Delete failed:", error);
    throw error;
  }
};

export const transmitVehicleToRNDC = async (vehicle: Vehicle) => {
    const supabase = createClient();
    const xmlBody = generateVehicleXML(vehicle, { user: "USER", password: "PW", nit: "900" });
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const updateData = { 
        rndc_registrado: true, 
        rndc_fecha_registro: new Date().toISOString() 
    };

    if (!vehicle.id.includes('-') && vehicle.id.length < 5) {
        return { ...vehicle, ...updateData };
    }

    try {
        const { data, error } = await supabase
            .from('vehiculos')
            .update(updateData)
            .eq('id', vehicle.id)
            .select()
            .single();
            
        if(error) throw error;
        return data as Vehicle;
    } catch (e) {
        return { ...vehicle, ...updateData };
    }
};

// --- HELPER: LOGICA DE NEGOCIO ---
async function syncMaintenanceFromVehicle(vehicleId: string, newStatus: string, placa: string) {
    const supabase = createClient();
    try {
        const { data: activeRecords } = await supabase
            .from('mantenimientos')
            .select('id, estado')
            .eq('vehiculo_id', vehicleId)
            .in('estado', ['en_proceso', 'programado']);

        const activeMaintenance = activeRecords && activeRecords.length > 0 ? activeRecords[0] : null;

        if (newStatus === 'mantenimiento') {
            if (!activeMaintenance) {
                console.log(`Auto-generando orden de mantenimiento para ${placa}`);
                await createMaintenance({
                    vehiculo_id: vehicleId,
                    fecha_entrada: new Date().toISOString().split('T')[0],
                    tipo: 'correctivo',
                    descripcion: `Orden automática: Vehículo ${placa} ingresado/actualizado a estado Mantenimiento.`,
                    taller_proveedor: 'Taller Interno / Por Asignar',
                    costo_total: 0,
                    kilometraje_actual: 0,
                    estado: 'en_proceso'
                });
            }
        }
        else if ((newStatus === 'activo' || newStatus === 'en_ruta') && activeMaintenance) {
            console.log(`Auto-cerrando orden de mantenimiento para ${placa}`);
            await updateMaintenance(activeMaintenance.id, {
                estado: 'finalizado',
                fecha_salida: new Date().toISOString().split('T')[0]
            });
        }
    } catch (e) {
        console.warn("Error en sync automática de mantenimiento (Vehicle -> Maintenance):", e);
    }
>>>>>>> 9512943437e087233e544770178480df0f8c6177
}
