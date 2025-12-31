"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

// Create admin client for server actions
const createSupabaseAdminClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!;

  if (!supabaseServiceKey) {
    throw new Error(
      "SUPABASE_SERVICE_KEY is not set. Cannot create admin client.",
    );
  }

  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

// ============================================
// TENANT MANAGEMENT
// ============================================

export interface CreateTenantInput {
  name: string;
  subdomain: string;
}

export interface CreateTenantResponse {
  success: boolean;
  tenantId?: string;
  error?: string;
}

/**
 * Crea un nuevo tenant en el sistema
 * Solo puede ser ejecutado por superadmin
 */
export async function createTenant(
  input: CreateTenantInput,
): Promise<CreateTenantResponse> {
  try {
    const supabaseAdmin = createSupabaseAdminClient();

    // Validar input
    if (!input.name || input.name.trim().length === 0) {
      return {
        success: false,
        error: "El nombre de la empresa es requerido",
      };
    }

    if (!input.subdomain || input.subdomain.trim().length === 0) {
      return {
        success: false,
        error: "El subdominio es requerido",
      };
    }

    // Validar formato del subdominio (solo letras, números y guiones)
    const subdomainRegex = /^[a-z0-9-]+$/;
    if (!subdomainRegex.test(input.subdomain)) {
      return {
        success: false,
        error:
          "El subdominio solo puede contener letras minúsculas, números y guiones",
      };
    }

    // Verificar si el subdominio ya existe
    const { data: existingTenant } = await supabaseAdmin
      .from("tenants")
      .select("id")
      .eq("subdomain", input.subdomain)
      .single();

    if (existingTenant) {
      return {
        success: false,
        error: "Este subdominio ya está en uso",
      };
    }

    // Crear el tenant
    const { data: newTenant, error: createError } = await supabaseAdmin
      .from("tenants")
      .insert({
        name: input.name.trim(),
        subdomain: input.subdomain.trim().toLowerCase(),
        settings: {},
      })
      .select()
      .single();

    if (createError || !newTenant) {
      console.error("Error al crear tenant:", createError);
      return {
        success: false,
        error: `Error al crear la empresa: ${createError?.message || "Error desconocido"}`,
      };
    }

    // Revalidar la página de admin para mostrar el nuevo tenant
    revalidatePath("/admin");

    return {
      success: true,
      tenantId: newTenant.id,
    };
  } catch (error) {
    console.error("Error en createTenant:", error);
    return {
      success: false,
      error: "Error inesperado al crear la empresa",
    };
  }
}

/**
 * Obtiene la lista de todos los tenants
 * Solo para superadmin
 */
export async function listTenants() {
  try {
    const supabaseAdmin = createSupabaseAdminClient();

    const { data: tenants, error } = await supabaseAdmin
      .from("tenants")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error al listar tenants:", error);
      return { success: false, error: error.message, tenants: [] };
    }

    return { success: true, tenants: tenants || [] };
  } catch (error) {
    console.error("Error en listTenants:", error);
    return { success: false, error: "Error al obtener tenants", tenants: [] };
  }
}

// ============================================
// USER MANAGEMENT
// ============================================

export interface CreateUserInput {
  email: string;
  password: string;
  tenantId: string;
  role: "admin" | "member";
  fullName?: string;
}

export interface CreateUserResponse {
  success: boolean;
  userId?: string;
  error?: string;
}

/**
 * Crea un nuevo usuario y lo asigna a un tenant
 * Solo puede ser ejecutado por superadmin
 */
export async function createUserWithTenant(
  input: CreateUserInput,
): Promise<CreateUserResponse> {
  try {
    const supabaseAdmin = createSupabaseAdminClient();

    // Validar input
    if (!input.email || input.email.trim().length === 0) {
      return {
        success: false,
        error: "El email es requerido",
      };
    }

    if (!input.password || input.password.length < 6) {
      return {
        success: false,
        error: "La contraseña debe tener al menos 6 caracteres",
      };
    }

    if (!input.tenantId) {
      return {
        success: false,
        error: "Debe seleccionar una empresa",
      };
    }

    // Validar que el tenant existe
    const { data: tenant } = await supabaseAdmin
      .from("tenants")
      .select("id")
      .eq("id", input.tenantId)
      .single();

    if (!tenant) {
      return {
        success: false,
        error: "La empresa seleccionada no existe",
      };
    }

    // Crear el usuario en auth
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email: input.email.trim().toLowerCase(),
        password: input.password,
        email_confirm: true,
        user_metadata: {
          full_name: input.fullName || input.email.split("@")[0],
        },
      });

    if (authError || !authData.user) {
      console.error("Error al crear usuario en auth:", authError);
      return {
        success: false,
        error: `Error al crear usuario: ${authError?.message || "Error desconocido"}`,
      };
    }

    const userId = authData.user.id;

    // Crear el perfil del usuario
    const { error: profileError } = await supabaseAdmin
      .from("profiles")
      .insert({
        id: userId,
        role: "user", // Role normal, no superadmin
      });

    if (profileError) {
      console.error("Error al crear perfil:", profileError);
      // No retornamos error, el perfil se puede crear después
    }

    // Asignar el usuario al tenant
    const { error: userTenantError } = await supabaseAdmin
      .from("user_tenants")
      .insert({
        user_id: userId,
        tenant_id: input.tenantId,
        role: input.role,
      });

    if (userTenantError) {
      console.error("Error al asignar usuario a tenant:", userTenantError);
      // Si falla, intentamos eliminar el usuario creado
      await supabaseAdmin.auth.admin.deleteUser(userId);
      return {
        success: false,
        error: `Error al asignar usuario a la empresa: ${userTenantError.message}`,
      };
    }

    // Revalidar las páginas relevantes
    revalidatePath("/admin");
    revalidatePath("/admin/usuarios");

    return {
      success: true,
      userId: userId,
    };
  } catch (error) {
    console.error("Error en createUserWithTenant:", error);
    return {
      success: false,
      error: "Error inesperado al crear el usuario",
    };
  }
}

/**
 * Obtiene todos los usuarios de un tenant específico
 */
export async function getUsersByTenant(tenantId: string) {
  try {
    const supabaseAdmin = createSupabaseAdminClient();

    const { data: userTenants, error } = await supabaseAdmin
      .from("user_tenants")
      .select(
        `
        *,
        profiles:user_id (
          id,
          email,
          nombre,
          role
        )
      `,
      )
      .eq("tenant_id", tenantId);

    if (error) {
      console.error("Error al obtener usuarios del tenant:", error);
      return { success: false, error: error.message, users: [] };
    }

    return { success: true, users: userTenants || [] };
  } catch (error) {
    console.error("Error en getUsersByTenant:", error);
    return { success: false, error: "Error al obtener usuarios", users: [] };
  }
}

/**
 * Obtiene todos los usuarios del sistema con sus tenants
 */
export async function listAllUsers() {
  try {
    const supabaseAdmin = createSupabaseAdminClient();

    const { data: userTenants, error } = await supabaseAdmin
      .from("user_tenants")
      .select(
        `
        *,
        profiles:user_id (
          id,
          email,
          nombre,
          role
        ),
        tenants:tenant_id (
          id,
          name,
          subdomain
        )
      `,
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error al listar usuarios:", error);
      return { success: false, error: error.message, users: [] };
    }

    return { success: true, users: userTenants || [] };
  } catch (error) {
    console.error("Error en listAllUsers:", error);
    return { success: false, error: "Error al obtener usuarios", users: [] };
  }
}

/**
 * Elimina un usuario del sistema
 */
export async function deleteUser(userId: string): Promise<CreateUserResponse> {
  try {
    const supabaseAdmin = createSupabaseAdminClient();

    // Eliminar el usuario de auth (cascade eliminará los registros relacionados)
    const { error: deleteError } =
      await supabaseAdmin.auth.admin.deleteUser(userId);

    if (deleteError) {
      console.error("Error al eliminar usuario:", deleteError);
      return {
        success: false,
        error: `Error al eliminar usuario: ${deleteError.message}`,
      };
    }

    // Revalidar páginas
    revalidatePath("/admin");
    revalidatePath("/admin/usuarios");

    return {
      success: true,
      userId: userId,
    };
  } catch (error) {
    console.error("Error en deleteUser:", error);
    return {
      success: false,
      error: "Error inesperado al eliminar el usuario",
    };
  }
}
