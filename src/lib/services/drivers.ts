<<<<<<< HEAD
import { createClient } from "../supabase";
import { Driver, DriverFormData } from "../../types/driver";
import { verifyEntityStatus } from "./compliance";

export const getDrivers = async () => {
  const supabase = createClient();

  try {
    // 1. Obtener conductores
    const { data: drivers, error: driversError } = await supabase
      .from("conductores")
      .select("*")
      .order("created_at", { ascending: false });

    if (driversError) throw driversError;
    if (!drivers || drivers.length === 0) return [] as Driver[];

    // 2. Obtener manifiestos activos para encontrar vehículos asignados
    const driverIds = drivers.map((d) => d.id);
    const { data: activeManifests } = await supabase
      .from("manifiestos")
      .select("conductor_id, vehiculo_id")
      .in("conductor_id", driverIds)
      .in("estado", [
        "borrador",
        "emitido",
        "pendiente",
        "en_transito",
        "recolectado",
      ])
      .order("created_at", { ascending: false });

    // 3. Obtener vehículos de los manifiestos activos
    const vehicleIds = Array.from(
      new Set(
        activeManifests?.map((m: any) => m.vehiculo_id).filter(Boolean) || [],
      ),
    );

    let vehicles: any[] = [];
    if (vehicleIds.length > 0) {
      const { data: vehiclesData } = await supabase
        .from("vehiculos")
        .select("id, placa, marca, modelo")
        .in("id", vehicleIds);
      vehicles = vehiclesData || [];
    }

    // 4. Crear un mapa de conductor -> vehículo (usando el manifiesto más reciente)
    const driverVehicleMap = new Map<string, any>();
    if (activeManifests) {
      activeManifests.forEach((manifest: any) => {
        if (!driverVehicleMap.has(manifest.conductor_id)) {
          const vehicle = vehicles.find((v) => v.id === manifest.vehiculo_id);
          if (vehicle) {
            driverVehicleMap.set(manifest.conductor_id, vehicle);
          }
        }
      });
    }

    // 5. Unir datos
    const driversWithVehicles = drivers.map((driver: any) => {
      const vehicle = driverVehicleMap.get(driver.id);
      return {
        ...driver,
        vehiculo_placa: vehicle?.placa,
        vehiculo_marca: vehicle?.marca,
        vehiculo_modelo: vehicle?.modelo,
        // Mantener compatibilidad con campo vehiculo existente
        vehiculo: vehicle
          ? `${vehicle.marca} ${vehicle.modelo}`
          : driver.vehiculo,
      };
    });

    return driversWithVehicles as Driver[];
  } catch (error) {
    console.error("Error fetching drivers with vehicles:", error);
    // Fallback: retornar conductores sin vehículos
    const { data, error: fallbackError } = await supabase
      .from("conductores")
      .select("*")
      .order("created_at", { ascending: false });

    if (fallbackError) throw fallbackError;
    return data || [];
  }
=======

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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
};

export const createDriver = async (driver: DriverFormData) => {
  // 1. TRIGGER DE SEGURIDAD (LA/FT)
  console.log("Verificando antecedentes LA/FT...");
<<<<<<< HEAD
  const securityCheck = await verifyEntityStatus(driver.cedula, "conductor");

  if (!securityCheck.allowed) {
    throw new Error(securityCheck.reason);
=======
  const securityCheck = await verifyEntityStatus(driver.cedula, 'conductor');
  
  if (!securityCheck.allowed) {
      throw new Error(securityCheck.reason);
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  }

  const supabase = createClient();
  const { data, error } = await supabase
<<<<<<< HEAD
    .from("conductores")
=======
    .from('conductores')
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    .insert([driver])
    .select()
    .single();

  if (error) throw error;
  return data as Driver;
};

<<<<<<< HEAD
export const updateDriver = async (
  id: string,
  driver: Partial<DriverFormData>,
) => {
  // También verificamos al actualizar, por si cambian la cédula a una reportada
  if (driver.cedula) {
    const securityCheck = await verifyEntityStatus(driver.cedula, "conductor");
    if (!securityCheck.allowed) throw new Error(securityCheck.reason);
=======
export const updateDriver = async (id: string, driver: Partial<DriverFormData>) => {
  // También verificamos al actualizar, por si cambian la cédula a una reportada
  if (driver.cedula) {
      const securityCheck = await verifyEntityStatus(driver.cedula, 'conductor');
      if (!securityCheck.allowed) throw new Error(securityCheck.reason);
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  }

  const supabase = createClient();
  const { data, error } = await supabase
<<<<<<< HEAD
    .from("conductores")
    .update(driver)
    .eq("id", id)
=======
    .from('conductores')
    .update(driver)
    .eq('id', id)
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    .select()
    .single();

  if (error) throw error;
  return data as Driver;
};

export const deleteDriver = async (id: string) => {
  const supabase = createClient();
<<<<<<< HEAD
  const { error } = await supabase.from("conductores").delete().eq("id", id);
=======
  const { error } = await supabase
    .from('conductores')
    .delete()
    .eq('id', id);
>>>>>>> 9512943437e087233e544770178480df0f8c6177

  if (error) throw error;
  return true;
};
