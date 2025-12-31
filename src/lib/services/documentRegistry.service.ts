// src/lib/services/documentRegistry.service.ts

import { createClient } from "../supabase";
import {
  Documento,
  DocumentoValidacion,
  EntidadTipo,
} from "../../types/document";

const supabase = createClient();

// --- Documento CRUD ---

/**
 * Creates a new document record.
 * @param docData - The data for the new document.
 */
export const createDocumento = async (docData: Partial<Documento>) => {
  const { data, error } = await supabase
    .from("documentos")
    .insert([docData])
    .select()
    .single();

  if (error) throw error;
  return data as Documento;
};

/**
 * Gets a documento by its ID.
 * @param id - The ID of the document.
 */
export const getDocumentoById = async (id: string) => {
  const { data, error } = await supabase
    .from("documentos")
    .select("*, documento_validaciones(*)")
    .eq("id", id)
    .order("fecha_verificacion", {
      referencedTable: "documento_validaciones",
      ascending: false,
    })
    .single();

  if (error) throw error;
  return data as Documento;
};

/**
 * Updates a documento.
 * @param id - The ID of the document to update.
 * @param updates - The updates to apply.
 */
export const updateDocumento = async (
  id: string,
  updates: Partial<Documento>,
) => {
  const { data, error } = await supabase
    .from("documentos")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Documento;
};

/**
 * Lists all documentos for a given entity.
 * @param entidadId - The ID of the entity (e.g., vehiculo_id, conductor_id).
 * @param entidadTipo - The type of the entity.
 */
export const listDocumentosByEntity = async (
  entidadId: string,
  entidadTipo: EntidadTipo,
) => {
  const { data, error } = await supabase
    .from("documentos")
    .select("*, documento_validaciones(*)")
    .eq("entidad_id", entidadId)
    .eq("entidad_tipo", entidadTipo)
    .order("fecha_verificacion", {
      referencedTable: "documento_validaciones",
      ascending: false,
    });

  if (error) throw error;
  return data as Documento[];
};

/**
 * NOTE: This is a simplified version. For production, create a PostgreSQL RPC function
 * that takes filters and performs the JOINs and filtering on the database side
 * for much better performance.
 *
 * Lists all documents in the system, with optional filters.
 * @param filters - Optional filters for the query.
 */
export const listAllDocuments = async (filters: any = {}) => {
  const supabase = createClient();
  // This query is intentionally simple. It fetches all documents and their validations.
  // The UI will perform the client-side filtering.
  // The 'entidad_nombre' is not available here without complex joins, so the
  // UI will have to display the ID for now.
  let query = supabase
    .from("documentos")
    .select(
      `
            *,
            latest_validation:documento_validaciones(*)
        `,
    )
    .order("fecha_verificacion", {
      referencedTable: "documento_validaciones",
      ascending: false,
    });

  const { data, error } = await query;

  if (error) throw error;
  return data as Documento[];
};

/**
 * Uploads a file to Supabase Storage and creates a corresponding document record in the database.
 * @param file The file to upload.
 * @param docMetadata Metadata for the document record.
 */
export const uploadAndRegisterDocument = async (
  file: File,
  docMetadata: Omit<
    Documento,
    "id" | "storage_path" | "created_at" | "updated_at"
  >,
) => {
  const supabase = createClient();
  const filePath = `${docMetadata.entidad_tipo}/${docMetadata.entidad_id}/${Date.now()}-${file.name}`;

  // 1. Upload file to Supabase Storage
  const { error: uploadError } = await supabase.storage
    .from("documentos") // Bucket name must be 'documentos'
    .upload(filePath, file);

  if (uploadError) {
    console.error("Storage Error:", uploadError);
    throw new Error(`Error al subir el archivo: ${uploadError.message}`);
  }

  // 2. Create the document record in the database
  const { data: dbData, error: dbError } = await supabase
    .from("documentos")
    .insert({
      ...docMetadata,
      storage_path: filePath,
    })
    .select()
    .single();

  if (dbError) {
    console.error("Database Error:", dbError);
    // Attempt to delete the orphaned file from storage if DB insert fails
    await supabase.storage.from("documentos").remove([filePath]);
    throw new Error(
      `Error al registrar el documento en la base de datos: ${dbError.message}`,
    );
  }

  return dbData as Documento;
};

// --- DocumentoValidacion CRUD ---

/**
 * Adds a new validation record for a document.
 * @param validationData - The validation data.
 */
export const addDocumentoValidation = async (
  validationData: Partial<DocumentoValidacion>,
) => {
  const { data, error } = await supabase
    .from("documento_validaciones")
    .insert([validationData])
    .select()
    .single();

  if (error) throw error;
  return data as DocumentoValidacion;
};

// --- Core Validation Logic ---

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Verifies all required documents for a given entity.
 * @param entidadId - The ID of the entity.
 * @param entidadTipo - The type of the entity.
 * @returns A validation result.
 */
export const verificarEntidad = async (
  entidadId: string,
  entidadTipo: EntidadTipo,
): Promise<ValidationResult> => {
  const requiredDocsConfig = {
    conductor: [
      "Licencia de Conducción",
      "Cédula de Ciudadanía",
      "Examen Médico",
    ],
    vehiculo: ["SOAT", "Revisión Técnico-Mecánica", "Tarjeta de Propiedad"],
    empresa: [],
    carga: [],
  };

  const requiredDocs = requiredDocsConfig[entidadTipo];
  if (requiredDocs.length === 0) {
    return { isValid: true, errors: [], warnings: [] };
  }

  const documents = await listDocumentosByEntity(entidadId, entidadTipo);
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const docName of requiredDocs) {
    const doc = documents.find((d) => d.nombre_documento === docName);
    if (!doc) {
      errors.push(`Documento faltante: ${docName}`);
      continue;
    }

    const validation = doc.latest_validation;
    if (!validation) {
      warnings.push(`Documento '${docName}' está pendiente de verificación.`);
      continue;
    }

    if (validation.estado_verificacion === "vencido") {
      errors.push(`Documento '${docName}' está vencido.`);
    } else if (validation.estado_verificacion === "proximo_a_vencer") {
      warnings.push(`Documento '${docName}' está próximo a vencer.`);
    } else if (validation.estado_verificacion !== "valido") {
      errors.push(
        `Documento '${docName}' tiene un estado inválido: ${validation.estado_verificacion}`,
      );
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};
