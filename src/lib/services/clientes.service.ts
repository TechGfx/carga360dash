// src/lib/services/clientes.service.ts
import { createClient } from "../supabase";

// Define the type for a client based on the new schema
export interface Cliente {
  id: string;
  tenant_id: string;
  nombre: string;
  identificacion: string;
  created_at: string;
}

/**
 * Fetches all clients for the current user's tenant.
 * @returns A promise that resolves to an array of clients.
 */
export async function getClientes(): Promise<Cliente[]> {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    console.warn("No active session to fetch clients.");
    return [];
  }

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
    const { data, error } = await supabase
      .from("clientes")
      .select("*")
      .eq("tenant_id", tenantId)
      .order("nombre", { ascending: true });

    if (error) {
      console.error("Error fetching clients:", error);
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error(
      "An unexpected error occurred while fetching clients:",
      error,
    );
    return [];
  }
}

/**
 * Finds a client by identification number or creates a new one if not found.
 * @param payload - The client's name and identification number.
 * @returns The found or newly created client.
 */
export async function findOrCreateCliente(payload: {
  nombre: string;
  identificacion: string;
}): Promise<Cliente> {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw new Error("No hay sesión activa.");

  const { data: profile } = await supabase
    .from("profiles")
    .select("tenant_id")
    .eq("id", session.user.id)
    .single();
  const tenantId = profile?.tenant_id;
  if (!tenantId) throw new Error("No se pudo obtener el ID del tenant.");

  if (!payload.identificacion || !payload.nombre) {
    throw new Error(
      "El nombre y la identificación del cliente son requeridos.",
    );
  }

  // 1. Try to find the client
  const { data: existingClient, error: findError } = await supabase
    .from("clientes")
    .select("*")
    .eq("tenant_id", tenantId)
    .eq("identificacion", payload.identificacion)
    .single();

  if (findError && findError.code !== "PGRST116") {
    // PGRST116 is "exact one row not found"
    console.error("Error finding client:", findError);
    throw findError;
  }

  if (existingClient) {
    return existingClient;
  }

  // 2. If not found, create it
  const { data: newClient, error: createError } = await supabase
    .from("clientes")
    .insert({
      tenant_id: tenantId,
      nombre: payload.nombre,
      identificacion: payload.identificacion,
    })
    .select()
    .single();

  if (createError || !newClient) {
    console.error("Error creating client:", createError);
    throw createError || new Error("Failed to create client.");
  }

  return newClient;
}
