<<<<<<< HEAD
import { createClient } from "../supabase";
import { Manifest, ManifestFormData } from "../../types/manifest";
import { mockManifests } from "../../data/mock-manifests";
import { generateManifestXML } from "../rndc/xml-templates";
import { verifyEntityStatus } from "./compliance"; // Gatekeeper
=======

import { createClient } from '../supabase';
import { Manifest, ManifestFormData } from '../../types/manifest';
import { mockManifests } from '../../data/mock-manifests';
import { generateManifestXML } from '../rndc/xml-templates';
import { verifyEntityStatus } from './compliance'; // Gatekeeper
>>>>>>> 9512943437e087233e544770178480df0f8c6177

// Config dummy for RNDC simulation
const RNDC_CONFIG = { user: "USUARIO1", password: "PW", nit: "900301001" };

<<<<<<< HEAD
export async function getManifestById(id: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("manifiestos")
    .select(
      `
      *,
      ruta:rutas(id, origen, destino),
      conductor:conductor_id(id, nombre, cedula),
      vehiculo:vehiculo_id(id, placa, marca, modelo, vencimiento_soat, tipo)
    `,
    )
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching manifest by id:", error);
    return null;
  }

  return data;
}

export const getManifests = async () => {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("No hay sesión activa.");
  }
  const tenantId = session.user.user_metadata.tenant_id;
  if (!tenantId) {
    throw new Error("No se pudo obtener el ID del tenant.");
  }

  try {
    const { data, error } = await supabase
      .from("manifiestos")
      .select(
        `
=======
export const getManifests = async () => {
  const supabase = createClient();
  
  try {
    const { data, error } = await supabase
        .from('manifiestos')
        .select(`
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        *,
        conductor:conductores!conductor_id(nombre, cedula),
        vehiculo:vehiculos!vehiculo_id(placa, placa_remolque),
        ruta:rutas!ruta_id(origen, destino)
<<<<<<< HEAD
        `,
      )
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase Error (getManifests):", error);
      throw error;
    }

    const formattedData = data.map((item: any) => {
      const origen = item.ruta.origen.split(",")[0];
      const destino = item.ruta.destino.split(",")[0];
      return {
=======
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Supabase Error (getManifests):", error.message);
        throw error;
    }

    const formattedData = data.map((item: any) => ({
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        ...item,
        conductor_nombre: item.conductor?.nombre,
        conductor_cedula: item.conductor?.cedula,
        vehiculo_placa: item.vehiculo?.placa,
        vehiculo_remolque: item.vehiculo?.placa_remolque,
<<<<<<< HEAD
        ruta_nombre: `${origen} - ${destino}`,
      };
    });

    return formattedData as Manifest[];
  } catch (error) {
    console.warn("Error crítico obteniendo manifiestos. Usando mocks.", error);
    return mockManifests;
=======
        ruta_nombre: item.ruta ? `${item.ruta.origen} - ${item.ruta.destino}` : undefined
    }));

    return formattedData as Manifest[];
  } catch (error) {
      console.warn("Error crítico obteniendo manifiestos. Usando mocks.");
      return mockManifests;
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  }
};

export const createManifest = async (manifest: ManifestFormData) => {
  const supabase = createClient();
<<<<<<< HEAD
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("No hay sesión activa.");
  }
  const userId = session.user.id;
  const { data: profile } = await supabase
    .from("profiles")
    .select("tenant_id")
    .eq("id", userId)
    .single();

  if (!profile || !profile.tenant_id) {
    throw new Error("No se pudo obtener el ID del tenant desde el perfil.");
  }
  const tenantId = profile.tenant_id;

=======
  
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  // --- 1. BLOQUEO DE SEGURIDAD (TRIGGERS LÓGICOS) ---
  console.log("Iniciando validación de seguridad LA/FT para despacho...");

  // A. Obtener datos reales para validar (ya que el formulario solo trae IDs)
  // En una app real, esto podría optimizarse con un Promise.all de selects
<<<<<<< HEAD

  // Validar Conductor
  const { data: driverData } = await supabase
    .from("conductores")
    .select("cedula")
    .eq("id", manifest.conductor_id)
    .single();
  if (driverData) {
    const driverCheck = await verifyEntityStatus(
      driverData.cedula,
      "conductor",
    );
    if (!driverCheck.allowed)
      throw new Error(`NO SE PUEDE DESPACHAR: ${driverCheck.reason}`);
  }

  // Validar Vehículo
  const { data: vehicleData } = await supabase
    .from("vehiculos")
    .select("placa")
    .eq("id", manifest.vehiculo_id)
    .single();
  if (vehicleData) {
    const vehicleCheck = await verifyEntityStatus(
      vehicleData.placa,
      "vehiculo",
    );
    if (!vehicleCheck.allowed)
      throw new Error(`NO SE PUEDE DESPACHAR: ${vehicleCheck.reason}`);
  }

  // Validar Titular (Dueño de la carga o del manifiesto)
  const titularCheck = await verifyEntityStatus(
    manifest.titular_cedula,
    "cliente",
  ); // Asumiendo titular como cliente/tercero
  if (!titularCheck.allowed)
    throw new Error(`NO SE PUEDE DESPACHAR: ${titularCheck.reason}`);
=======
  
  // Validar Conductor
  const { data: driverData } = await supabase.from('conductores').select('cedula').eq('id', manifest.conductor_id).single();
  if (driverData) {
      const driverCheck = await verifyEntityStatus(driverData.cedula, 'conductor');
      if (!driverCheck.allowed) throw new Error(`NO SE PUEDE DESPACHAR: ${driverCheck.reason}`);
  }

  // Validar Vehículo
  const { data: vehicleData } = await supabase.from('vehiculos').select('placa').eq('id', manifest.vehiculo_id).single();
  if (vehicleData) {
      const vehicleCheck = await verifyEntityStatus(vehicleData.placa, 'vehiculo');
      if (!vehicleCheck.allowed) throw new Error(`NO SE PUEDE DESPACHAR: ${vehicleCheck.reason}`);
  }

  // Validar Titular (Dueño de la carga o del manifiesto)
  const titularCheck = await verifyEntityStatus(manifest.titular_cedula, 'cliente'); // Asumiendo titular como cliente/tercero
  if (!titularCheck.allowed) throw new Error(`NO SE PUEDE DESPACHAR: ${titularCheck.reason}`);
>>>>>>> 9512943437e087233e544770178480df0f8c6177

  // --- FIN BLOQUEO ---

  const numero_manifiesto = `MAN-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`;
<<<<<<< HEAD
  const newManifest = {
    ...manifest,
    numero_manifiesto,
    tenant_id: tenantId,
  };

  try {
    const { data, error } = await supabase
      .from("manifiestos")
      .insert([newManifest])
      .select()
      .single();
=======
  const newManifest = { ...manifest, numero_manifiesto };

  try {
    const { data, error } = await supabase
        .from('manifiestos')
        .insert([newManifest])
        .select()
        .single();
>>>>>>> 9512943437e087233e544770178480df0f8c6177

    if (error) throw error;
    return data as Manifest;
  } catch (error: any) {
    console.error("Error creating manifest in DB:", error);
    throw error;
  }
};

<<<<<<< HEAD
export const updateManifest = async (
  id: string,
  manifest: Partial<ManifestFormData>,
) => {
  const supabase = createClient();

  if (!id.includes("-") && id.length < 10)
    return { id, ...manifest } as Manifest;

  const { data, error } = await supabase
    .from("manifiestos")
    .update(manifest)
    .eq("id", id)
    .select()
    .single();
=======
export const updateManifest = async (id: string, manifest: Partial<ManifestFormData>) => {
  const supabase = createClient();
  
  if (!id.includes('-') && id.length < 10) return { id, ...manifest } as Manifest;

  const { data, error } = await supabase
      .from('manifiestos')
      .update(manifest)
      .eq('id', id)
      .select()
      .single();
>>>>>>> 9512943437e087233e544770178480df0f8c6177

  if (error) throw error;
  return data as Manifest;
};

export const deleteManifest = async (id: string) => {
  const supabase = createClient();
<<<<<<< HEAD
  if (!id.includes("-") && id.length < 10) return true;
  try {
    await supabase.from("manifiestos").delete().eq("id", id);
    return true;
  } catch (e) {
    throw e;
=======
  if (!id.includes('-') && id.length < 10) return true;
  try {
      await supabase.from('manifiestos').delete().eq('id', id);
      return true;
  } catch (e) {
      throw e;
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  }
};

// --- TRANSMISIÓN REAL (SIMULADA) ---
export const transmitToRNDC = async (manifestId: string) => {
<<<<<<< HEAD
  const supabase = createClient();

  const { data: manifest, error: mError } = await supabase
    .from("manifiestos")
    .select(
      `*, conductor:conductores!conductor_id(*), vehiculo:vehiculos!vehiculo_id(*)`,
    )
    .eq("id", manifestId)
    .single();

  if (mError || !manifest) throw new Error("Manifest not found");

  let remesas = [];
  if (manifest.remesas_asociadas && manifest.remesas_asociadas.length > 0) {
    const { data: rData } = await supabase
      .from("envios")
      .select("*")
      .in("id", manifest.remesas_asociadas);
    remesas = rData || [];
  }

  const xml = generateManifestXML(
    manifest,
    manifest.vehiculo,
    manifest.conductor,
    remesas,
    RNDC_CONFIG,
  );

  await new Promise((resolve) => setTimeout(resolve, 2500));

  const fakeAuthNumber = Math.floor(Math.random() * 900000000) + 100000000;
  const now = new Date().toISOString();

  const updateData: Partial<Manifest> = {
    estado: "emitido",
    rndc_estado: "autorizado",
    rndc_numero_autorizacion: fakeAuthNumber.toString(),
    rndc_fecha_autorizacion: now,
  };

  if (!manifestId.includes("-") && manifestId.length < 10) {
    return { ...updateData };
  }

  try {
    const { data, error } = await supabase
      .from("manifiestos")
      .update(updateData)
      .eq("id", manifestId)
      .select()
      .single();

    if (error) throw error;
    return updateData;
  } catch (err: any) {
    console.error("RNDC DB Update failed", err);
    throw err;
  }
=======
    const supabase = createClient();

    const { data: manifest, error: mError } = await supabase
        .from('manifiestos')
        .select(`*, conductor:conductores!conductor_id(*), vehiculo:vehiculos!vehiculo_id(*)`)
        .eq('id', manifestId)
        .single();
        
    if(mError || !manifest) throw new Error("Manifest not found");

    let remesas = [];
    if (manifest.remesas_asociadas && manifest.remesas_asociadas.length > 0) {
        const { data: rData } = await supabase.from('envios').select('*').in('id', manifest.remesas_asociadas);
        remesas = rData || [];
    }

    const xml = generateManifestXML(manifest, manifest.vehiculo, manifest.conductor, remesas, RNDC_CONFIG);
    
    await new Promise(resolve => setTimeout(resolve, 2500));

    const fakeAuthNumber = Math.floor(Math.random() * 900000000) + 100000000;
    const now = new Date().toISOString();
    
    const updateData: Partial<Manifest> = {
        estado: 'emitido',
        rndc_estado: 'autorizado',
        rndc_numero_autorizacion: fakeAuthNumber.toString(),
        rndc_fecha_autorizacion: now
    };

    if (!manifestId.includes('-') && manifestId.length < 10) {
        return { ...updateData };
    }

    try {
        const { data, error } = await supabase
            .from('manifiestos')
            .update(updateData)
            .eq('id', manifestId)
            .select()
            .single();

        if (error) throw error;
        return updateData;

    } catch (err: any) {
        console.error("RNDC DB Update failed", err);
        throw err;
    }
>>>>>>> 9512943437e087233e544770178480df0f8c6177
};
