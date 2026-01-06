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
}
