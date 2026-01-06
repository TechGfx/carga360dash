import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!;

export async function POST(request: NextRequest) {
  // 1. Extract Bearer Token from header
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { error: "Acceso no autorizado: Token no encontrado." },
      { status: 401 },
    );
  }

  const jwt = authHeader.split(" ")[1];

  // 2. Validate the token and get the user
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: `Bearer ${jwt}` } },
  });

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "Acceso no autorizado: Token inválido." },
      { status: 401 },
    );
  }

  // 3. Proceed with the upload logic using the Admin Client to bypass RLS
  const formData = await request.formData();
  const file = formData.get("file") as File;
  const docName = formData.get("docName") as string;
  const expiryDate = formData.get("expiryDate") as string;
  const entityId = formData.get("entityId") as string;
  const entityType = formData.get("entityType") as any;

  if (!file || !docName || !entityId || !entityType) {
    return NextResponse.json(
      { error: "Faltan datos en el formulario." },
      { status: 400 },
    );
  }

  // Create admin client directly in the route
  if (!supabaseServiceKey) {
    return NextResponse.json(
      { error: "Configuración del servidor incompleta." },
      { status: 500 },
    );
  }

  const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const filePath = `${entityType}/${entityId}/${Date.now()}-${file.name}`;

  // 4. Upload to Storage
  const { error: uploadError } = await supabaseAdmin.storage
    .from("documentos")
    .upload(filePath, file);

  if (uploadError) {
    console.error("Storage Error en API Route:", uploadError);
    return NextResponse.json(
      { error: `Error de Storage: ${uploadError.message}` },
      { status: 500 },
    );
  }

  // 5. Insert into Database, stamping the validated user ID
  const { error: dbError } = await supabaseAdmin.from("documentos").insert({
    nombre_documento: docName,
    fecha_vencimiento: expiryDate || null,
    entidad_id: entityId,
    entidad_tipo: entityType,
    storage_path: filePath,
    user_id: user.id,
  });

  if (dbError) {
    console.error("Database Error en API Route:", dbError);
    await supabaseAdmin.storage.from("documentos").remove([filePath]); // Rollback
    return NextResponse.json(
      { error: `Error de Base de Datos: ${dbError.message}` },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true });
}
