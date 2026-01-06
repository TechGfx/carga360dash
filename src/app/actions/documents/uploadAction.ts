"use server";

import "server-only";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

type EntidadTipo = "vehiculo" | "conductor" | "empresa" | "carga";

export async function uploadDocumentAction(formData: FormData) {
  // Security Guardrail: First, check if there is an active user session.
  const cookieStore = cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(
          cookiesToSet: {
            name: string;
            value: string;
            options: CookieOptions;
          }[],
        ) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Ignorable: can fail in Server Components without middleware
          }
        },
      },
    },
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    return {
      success: false,
      error: "Acceso no autorizado: Debes iniciar sesión.",
    };
  }

  const file = formData.get("file") as File | null;
  const docName = formData.get("docName") as string | null;
  const expiryDate = formData.get("expiryDate") as string | null;
  const entityId = formData.get("entityId") as string | null;
  const entityType = formData.get("entityType") as EntidadTipo | null;

  if (!file || file.size === 0 || !docName || !entityId || !entityType) {
    return {
      success: false,
      error: "Faltan datos en el formulario (archivo, nombre o entidad).",
    };
  }

  // Create Admin client to bypass RLS
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

  if (!supabaseServiceKey) {
    return {
      success: false,
      error: "Configuración del servidor incompleta.",
    };
  }

  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    supabaseServiceKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );

  const filePath = `${entityType}/${entityId}/${Date.now()}-${file.name}`;

  // 1. Subir a Storage
  const { error: uploadError } = await supabaseAdmin.storage
    .from("documentos")
    .upload(filePath, file);

  if (uploadError) {
    console.error("Storage Error:", uploadError);
    return {
      success: false,
      error: `Error de Storage: ${uploadError.message}`,
    };
  }

  // 2. Insertar en la Base de Datos
  const { data: newDocument, error: dbError } = await supabaseAdmin
    .from("documentos")
    .insert({
      nombre_documento: docName,
      fecha_vencimiento: expiryDate || null,
      entidad_id: entityId,
      entidad_tipo: entityType,
      storage_path: filePath,
      user_id: session.user.id,
    })
    .select()
    .single();

  if (dbError || !newDocument) {
    console.error("Database Error:", dbError);
    await supabaseAdmin.storage.from("documentos").remove([filePath]);
    return {
      success: false,
      error: dbError?.message || "No se pudo crear el registro del documento.",
    };
  }

  // 3. Crear un registro de validación por defecto
  let defaultStatus: "valido" | "vencido" = "valido";

  if (expiryDate) {
    const expiry = new Date(expiryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (expiry < today) {
      defaultStatus = "vencido";
    }
  }

  const { error: validationError } = await supabaseAdmin
    .from("documento_validaciones")
    .insert({
      documento_id: newDocument.id,
      estado_verificacion: defaultStatus,
      fuente_verificacion: "manual",
      verificado_por: session.user.id,
      resultado_verificacion: {
        info: `Documento cargado por usuario el ${new Date().toISOString()}`,
      },
    });

  if (validationError) {
    console.error(
      "Could not create default validation record:",
      validationError,
    );
  }

  return { success: true };
}
