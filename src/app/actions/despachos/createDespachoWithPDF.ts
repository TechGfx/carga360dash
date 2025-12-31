"use server";

import { createClient } from "@supabase/supabase-js";
import { Driver } from "../../../types/driver";
import { Vehicle } from "../../../types/vehicle";
import { Route } from "../../../types/route";
import jsPDF from "jspdf";

// Create admin client directly in the server action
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

interface CreateDespachoWithPDFInput {
  conductor_id: string;
  vehiculo_id: string;
  ruta_id: string;

  // Datos de carga
  descripcion_carga: string;
  peso_kg: number;
  valor_declarado: number;

  // Datos de remesa
  remitente_nombre: string;
  remitente_id: string;
  destinatario_nombre: string;
  destinatario_id: string;
  direccion_entrega: string;

  // Datos de manifiesto
  valor_flete: number;

  observaciones?: string;
}

interface CreateDespachoWithPDFResult {
  success: boolean;
  despachoId?: string;
  numeroOrden?: string;
  remesaConsecutivo?: string;
  manifestoNumero?: string;
  error?: string;
}

// Función para generar el PDF (servidor)
const generateOrdenCargaPDF = (data: {
  numeroOrden: string;
  fecha: string;
  conductorNombre: string;
  conductorCedula: string;
  conductorLicencia: string;
  vehiculoPlaca: string;
  vehiculoMarca: string;
  vehiculoModelo: string;
  rutaOrigen: string;
  rutaDestino: string;
  distanciaKm: number;
  tiempoEstimadoHoras: number;
  descripcionCarga: string;
  pesoKg: number;
  valorDeclarado?: number;
  observaciones?: string;
  empresaNombre: string;
  empresaNit: string;
  empresaDireccion: string;
  empresaTelefono: string;
}): jsPDF => {
  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;

  // ========== HEADER ==========
  doc.setFillColor(41, 128, 185);
  doc.rect(margin, yPosition, 30, 15, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text("LOGO", margin + 15, yPosition + 9, { align: "center" });

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(data.empresaNombre, margin + 35, yPosition + 5);

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text(`NIT: ${data.empresaNit}`, margin + 35, yPosition + 10);
  doc.text(
    `${data.empresaDireccion} | Tel: ${data.empresaTelefono}`,
    margin + 35,
    yPosition + 14,
  );

  // Título del documento
  yPosition += 25;
  doc.setFillColor(240, 240, 240);
  doc.rect(margin, yPosition, pageWidth - 2 * margin, 12, "F");
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(41, 128, 185);
  doc.text("ORDEN DE CARGA", pageWidth / 2, yPosition + 8, {
    align: "center",
  });

  // Número de orden y fecha
  yPosition += 18;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.text(`No. Orden: ${data.numeroOrden}`, margin, yPosition);
  doc.text(`Fecha: ${data.fecha}`, pageWidth - margin, yPosition, {
    align: "right",
  });

  // ========== INFORMACIÓN DEL CONDUCTOR ==========
  yPosition += 10;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(41, 128, 185);
  doc.text("INFORMACION DEL CONDUCTOR", margin, yPosition);

  yPosition += 2;
  doc.setDrawColor(41, 128, 185);
  doc.setLineWidth(0.5);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 8;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.text("Nombre:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(data.conductorNombre, margin + 30, yPosition);

  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Cedula:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(data.conductorCedula, margin + 30, yPosition);

  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Licencia:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(data.conductorLicencia, margin + 30, yPosition);

  // ========== INFORMACIÓN DEL VEHÍCULO ==========
  yPosition += 12;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(41, 128, 185);
  doc.text("INFORMACION DEL VEHICULO", margin, yPosition);

  yPosition += 2;
  doc.setDrawColor(41, 128, 185);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 8;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.text("Placa:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(data.vehiculoPlaca, margin + 30, yPosition);

  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Marca/Modelo:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(
    `${data.vehiculoMarca} ${data.vehiculoModelo}`,
    margin + 30,
    yPosition,
  );

  // ========== INFORMACIÓN DE LA RUTA ==========
  yPosition += 12;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(41, 128, 185);
  doc.text("INFORMACION DE LA RUTA", margin, yPosition);

  yPosition += 2;
  doc.setDrawColor(41, 128, 185);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 8;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.text("Origen:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(data.rutaOrigen, margin + 30, yPosition);

  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Destino:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(data.rutaDestino, margin + 30, yPosition);

  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Distancia:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(`${data.distanciaKm} km`, margin + 30, yPosition);

  doc.setFont("helvetica", "bold");
  doc.text("Tiempo estimado:", pageWidth / 2 + 10, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(`${data.tiempoEstimadoHoras} horas`, pageWidth / 2 + 45, yPosition);

  // ========== INFORMACIÓN DE LA CARGA ==========
  yPosition += 12;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(41, 128, 185);
  doc.text("INFORMACION DE LA CARGA", margin, yPosition);

  yPosition += 2;
  doc.setDrawColor(41, 128, 185);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 8;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.text("Descripcion:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  const descripcionLines = doc.splitTextToSize(
    data.descripcionCarga,
    pageWidth - margin * 2 - 35,
  );
  doc.text(descripcionLines, margin + 30, yPosition);
  yPosition += descripcionLines.length * 5;

  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Peso:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(`${data.pesoKg.toLocaleString()} kg`, margin + 30, yPosition);

  if (data.valorDeclarado) {
    doc.setFont("helvetica", "bold");
    doc.text("Valor declarado:", pageWidth / 2 + 10, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text(
      `$${data.valorDeclarado.toLocaleString()}`,
      pageWidth / 2 + 45,
      yPosition,
    );
  }

  // ========== OBSERVACIONES ==========
  if (data.observaciones) {
    yPosition += 12;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(41, 128, 185);
    doc.text("OBSERVACIONES", margin, yPosition);

    yPosition += 2;
    doc.setDrawColor(41, 128, 185);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);

    yPosition += 8;
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    const observacionesLines = doc.splitTextToSize(
      data.observaciones,
      pageWidth - margin * 2,
    );
    doc.text(observacionesLines, margin, yPosition);
    yPosition += observacionesLines.length * 5;
  }

  // ========== FIRMAS ==========
  yPosition = pageHeight - 60;

  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.3);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 15;

  // Firma del transportador
  doc.setDrawColor(0, 0, 0);
  doc.line(margin, yPosition, margin + 60, yPosition);
  yPosition += 5;
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("Firma del Transportador", margin + 30, yPosition, {
    align: "center",
  });
  yPosition += 4;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(data.conductorNombre, margin + 30, yPosition, { align: "center" });
  yPosition += 3;
  doc.text(`C.C. ${data.conductorCedula}`, margin + 30, yPosition, {
    align: "center",
  });

  // Firma autorizada de la empresa
  yPosition -= 12;
  const firmaX = pageWidth - margin - 60;
  doc.setDrawColor(0, 0, 0);
  doc.line(firmaX, yPosition, firmaX + 60, yPosition);
  yPosition += 5;
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.text("Firma Autorizada", firmaX + 30, yPosition, { align: "center" });
  yPosition += 4;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(data.empresaNombre, firmaX + 30, yPosition, { align: "center" });
  yPosition += 3;
  doc.text(`NIT: ${data.empresaNit}`, firmaX + 30, yPosition, {
    align: "center",
  });

  // ========== FOOTER ==========
  const footerY = pageHeight - 10;
  doc.setFontSize(7);
  doc.setTextColor(128, 128, 128);
  doc.text(
    `Documento generado electronicamente el ${new Date().toLocaleString("es-CO")}`,
    pageWidth / 2,
    footerY,
    { align: "center" },
  );

  return doc;
};

export async function createDespachoWithPDF(
  input: CreateDespachoWithPDFInput,
): Promise<CreateDespachoWithPDFResult> {
  console.log("=== SERVER ACTION: createDespachoWithPDF iniciado ===");
  console.log("Input recibido:", JSON.stringify(input, null, 2));

  try {
    console.log("Creando cliente admin de Supabase...");
    const supabaseAdmin = createSupabaseAdminClient();
    console.log("Cliente admin creado exitosamente");

    // Obtener datos completos de conductor, vehiculo y ruta
    console.log("Obteniendo datos de conductor, vehículo y ruta...");
    const { data: conductor } = await supabaseAdmin
      .from("conductores")
      .select("*")
      .eq("id", input.conductor_id)
      .single();

    const { data: vehiculo } = await supabaseAdmin
      .from("vehiculos")
      .select("*")
      .eq("id", input.vehiculo_id)
      .single();

    const { data: ruta } = await supabaseAdmin
      .from("rutas")
      .select("*")
      .eq("id", input.ruta_id)
      .single();

    if (!conductor || !vehiculo || !ruta) {
      return {
        success: false,
        error: "No se encontraron los datos de conductor, vehículo o ruta",
      };
    }

    // 1. CREAR REMESA
    console.log("=== Paso 1: Creando remesa ===");
    const remesaConsecutivo = `REM-${Date.now()}`;
    console.log("Consecutivo remesa:", remesaConsecutivo);

    const { data: newRemesa, error: remesaError } = await supabaseAdmin
      .from("remesas")
      .insert({
        consecutivo: remesaConsecutivo,
        tenant_id: "00000000-0000-0000-0000-000000000001",
        remitente_tipo_id: "N",
        remitente_id: input.remitente_id,
        remitente_nombre: input.remitente_nombre,
        remitente_sede: "1",
        destinatario_tipo_id: "N",
        destinatario_id: input.destinatario_id,
        destinatario_nombre: input.destinatario_nombre,
        destinatario_sede: "1",
        ciudad_origen: ruta.origen,
        ciudad_destino: ruta.destino,
        direccion_entrega: input.direccion_entrega,
        naturaleza_carga: "G",
        descripcion_producto: input.descripcion_carga,
        codigo_producto: "01",
        cantidad: 1,
        unidad_medida: "1",
        tipo_empaque: "10",
        peso_bultos: input.peso_kg,
        horas_pacto_carga: 2,
        minutos_pacto_carga: 0,
        horas_pacto_descargue: 2,
        minutos_pacto_descargue: 0,
        dueno_poliza: "E",
        num_poliza: "POL-001",
        compania_seguro: "Seguros ABC",
        vencimiento_poliza: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        estado: "pendiente",
        valor_declarado: input.valor_declarado || 0,
        rndc_estado: "pendiente",
      })
      .select()
      .single();

    if (remesaError || !newRemesa) {
      console.error("❌ Error al crear remesa:", remesaError);
      return {
        success: false,
        error: `Error al crear remesa: ${remesaError?.message}`,
      };
    }
    console.log("✅ Remesa creada exitosamente:", newRemesa.id);

    // 2. CREAR MANIFIESTO
    console.log("=== Paso 2: Creando manifiesto ===");
    const manifestoNumero = `MAN-${Date.now()}`;
    console.log("Número manifiesto:", manifestoNumero);

    const { data: newManifiesto, error: manifestoError } = await supabaseAdmin
      .from("manifiestos")
      .insert({
        numero_manifiesto: manifestoNumero,
        fecha_emision: new Date().toISOString().split("T")[0],
        conductor_id: input.conductor_id,
        vehiculo_id: input.vehiculo_id,
        ruta_id: input.ruta_id,
        titular_nombre: "Carga360",
        titular_cedula: "900123456",
        tipo_operacion: "general",
        naturaleza_carga: "normal",
        descripcion_carga: input.descripcion_carga,
        remitente: input.remitente_nombre,
        destinatario: input.destinatario_nombre,
        valor_flete: input.valor_flete,
        valor_anticipo: 0,
        retencion_fuente: 0,
        retencion_ica: 0,
        valor_neto_pagar: input.valor_flete,
        fecha_pago_saldo: new Date().toISOString().split("T")[0],
        lugar_pago_saldo: ruta.destino,
        responsable_cargue: "E",
        responsable_descargue: "E",
        remesas_asociadas: [newRemesa.id],
        estado: "borrador",
        observaciones: input.observaciones,
        tenant_id: "00000000-0000-0000-0000-000000000001",
        rndc_estado: "pendiente",
      })
      .select()
      .single();

    if (manifestoError || !newManifiesto) {
      console.error("❌ Error al crear manifiesto:", manifestoError);
      // Rollback remesa
      console.log("Rollback: eliminando remesa...");
      await supabaseAdmin.from("remesas").delete().eq("id", newRemesa.id);
      return {
        success: false,
        error: `Error al crear manifiesto: ${manifestoError?.message}`,
      };
    }
    console.log("✅ Manifiesto creado exitosamente:", newManifiesto.id);

    // 3. GENERAR PDF ORDEN DE CARGA
    console.log("=== Paso 3: Generando PDF ===");
    const numeroOrden = `OC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    console.log("Número orden:", numeroOrden);

    const doc = generateOrdenCargaPDF({
      numeroOrden,
      fecha: new Date().toLocaleDateString("es-CO"),
      conductorNombre: conductor.nombre,
      conductorCedula: conductor.cedula,
      conductorLicencia: conductor.licencia,
      vehiculoPlaca: vehiculo.placa,
      vehiculoMarca: vehiculo.marca,
      vehiculoModelo: vehiculo.modelo,
      rutaOrigen: ruta.origen,
      rutaDestino: ruta.destino,
      distanciaKm: ruta.distancia_km,
      tiempoEstimadoHoras: ruta.tiempo_estimado_horas,
      descripcionCarga: input.descripcion_carga,
      pesoKg: input.peso_kg,
      valorDeclarado: input.valor_declarado,
      observaciones: input.observaciones,
      empresaNombre: "Carga360",
      empresaNit: "900.123.456-7",
      empresaDireccion: "Calle 123 # 45-67, Bogota",
      empresaTelefono: "+57 (1) 234-5678",
    });

    // Convertir PDF a Buffer
    console.log("Convirtiendo PDF a buffer...");
    const pdfBuffer = Buffer.from(doc.output("arraybuffer"));
    console.log("PDF generado, tamaño:", pdfBuffer.length, "bytes");

    // Subir el PDF a Supabase Storage
    const filePath = `ordenes_carga/${numeroOrden}.pdf`;
    console.log("Subiendo PDF a Storage:", filePath);

    const { error: uploadError } = await supabaseAdmin.storage
      .from("documentos")
      .upload(filePath, pdfBuffer, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      console.error("❌ Error al subir PDF:", uploadError);
      return {
        success: false,
        error: `Error al subir PDF: ${uploadError.message}`,
      };
    }
    console.log("✅ PDF subido exitosamente");

    // Crear registro en la tabla documentos
    console.log("Creando registro en tabla documentos...");

    // Generar un UUID temporal válido que luego actualizaremos
    const tempUuid = "00000000-0000-0000-0000-000000000000";

    const { data: newDocument, error: dbError } = await supabaseAdmin
      .from("documentos")
      .insert({
        nombre_documento: numeroOrden,
        entidad_tipo: "carga",
        entidad_id: tempUuid,
        storage_path: filePath,
        metadata_externa: {
          tipo: "orden_carga",
          fecha_generacion: new Date().toISOString(),
        },
      })
      .select()
      .single();

    if (dbError || !newDocument) {
      console.error("❌ Error al crear documento:", dbError);
      console.log("Rollback: eliminando PDF de storage...");
      await supabaseAdmin.storage.from("documentos").remove([filePath]);
      return {
        success: false,
        error: `Error al registrar documento: ${dbError?.message}`,
      };
    }
    console.log("✅ Documento registrado exitosamente:", newDocument.id);

    // 4. CREAR DESPACHO
    console.log("=== Paso 4: Creando despacho ===");
    const { data: newDespacho, error: despachoError } = await supabaseAdmin
      .from("despachos")
      .insert({
        conductor_id: input.conductor_id,
        vehiculo_id: input.vehiculo_id,
        ruta_id: input.ruta_id,
        documento_orden_carga_id: newDocument.id,
        remesa_id: newRemesa.id,
        manifiesto_id: newManifiesto.id,
        estado: "planificado",
      })
      .select()
      .single();

    if (despachoError || !newDespacho) {
      console.error("❌ Error al crear despacho:", despachoError);
      // Rollback everything
      console.log("Rollback: eliminando todos los registros creados...");
      await supabaseAdmin.storage.from("documentos").remove([filePath]);
      await supabaseAdmin.from("documentos").delete().eq("id", newDocument.id);
      await supabaseAdmin
        .from("manifiestos")
        .delete()
        .eq("id", newManifiesto.id);
      await supabaseAdmin.from("remesas").delete().eq("id", newRemesa.id);
      return {
        success: false,
        error: `Error al crear despacho: ${despachoError?.message}`,
      };
    }
    console.log("✅ Despacho creado exitosamente:", newDespacho.id);

    // Actualizar el documento con el ID real del despacho
    console.log("Actualizando documento con ID de despacho...");
    await supabaseAdmin
      .from("documentos")
      .update({ entidad_id: newDespacho.id })
      .eq("id", newDocument.id);

    const result = {
      success: true,
      despachoId: newDespacho.id,
      numeroOrden,
      remesaConsecutivo,
      manifestoNumero,
    };

    console.log("=== ✅ PROCESO COMPLETADO EXITOSAMENTE ===");
    console.log("Resultado:", result);

    return result;
  } catch (error) {
    console.error("=== ❌ ERROR INESPERADO ===");
    console.error("Error completo:", error);
    console.error("Stack:", (error as Error).stack);
    return {
      success: false,
      error: `Error inesperado: ${(error as Error).message}`,
    };
  }
}
