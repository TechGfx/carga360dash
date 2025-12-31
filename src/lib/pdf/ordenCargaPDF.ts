import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface OrdenCargaData {
  // Información del despacho
  numeroOrden: string;
  fecha: string;

  // Información del conductor
  conductorNombre: string;
  conductorCedula: string;
  conductorLicencia: string;

  // Información del vehículo
  vehiculoPlaca: string;
  vehiculoMarca: string;
  vehiculoModelo: string;

  // Información de la ruta
  rutaOrigen: string;
  rutaDestino: string;
  distanciaKm: number;
  tiempoEstimadoHoras: number;

  // Información de la carga
  descripcionCarga: string;
  pesoKg: number;
  valorDeclarado?: number;

  // Información adicional
  observaciones?: string;

  // Información de la empresa (para logo y firma)
  empresaNombre: string;
  empresaNit: string;
  empresaDireccion: string;
  empresaTelefono: string;
}

export const generateOrdenCargaPDF = (data: OrdenCargaData): jsPDF => {
  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;

  // ========== HEADER ==========
  // Logo placeholder (puedes agregar una imagen real después)
  doc.setFillColor(41, 128, 185);
  doc.rect(margin, yPosition, 30, 15, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text("LOGO", margin + 15, yPosition + 9, { align: "center" });

  // Información de la empresa
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text(data.empresaNombre, margin + 35, yPosition + 5);

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text(`NIT: ${data.empresaNit}`, margin + 35, yPosition + 10);
  doc.text(`${data.empresaDireccion} | Tel: ${data.empresaTelefono}`, margin + 35, yPosition + 14);

  // Título del documento
  yPosition += 25;
  doc.setFillColor(240, 240, 240);
  doc.rect(margin, yPosition, pageWidth - 2 * margin, 12, "F");
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(41, 128, 185);
  doc.text("ORDEN DE CARGA", pageWidth / 2, yPosition + 8, { align: "center" });

  // Número de orden y fecha
  yPosition += 18;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.text(`No. Orden: ${data.numeroOrden}`, margin, yPosition);
  doc.text(`Fecha: ${data.fecha}`, pageWidth - margin, yPosition, { align: "right" });

  // ========== INFORMACIÓN DEL CONDUCTOR ==========
  yPosition += 10;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(41, 128, 185);
  doc.text("INFORMACIÓN DEL CONDUCTOR", margin, yPosition);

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
  doc.text("Cédula:", margin, yPosition);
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
  doc.text("INFORMACIÓN DEL VEHÍCULO", margin, yPosition);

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
  doc.text(`${data.vehiculoMarca} ${data.vehiculoModelo}`, margin + 30, yPosition);

  // ========== INFORMACIÓN DE LA RUTA ==========
  yPosition += 12;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(41, 128, 185);
  doc.text("INFORMACIÓN DE LA RUTA", margin, yPosition);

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
  doc.text("INFORMACIÓN DE LA CARGA", margin, yPosition);

  yPosition += 2;
  doc.setDrawColor(41, 128, 185);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 8;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold");
  doc.text("Descripción:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  const descripcionLines = doc.splitTextToSize(data.descripcionCarga, pageWidth - margin * 2 - 35);
  doc.text(descripcionLines, margin + 30, yPosition);
  yPosition += (descripcionLines.length * 5);

  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Peso:", margin, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(`${data.pesoKg.toLocaleString()} kg`, margin + 30, yPosition);

  if (data.valorDeclarado) {
    doc.setFont("helvetica", "bold");
    doc.text("Valor declarado:", pageWidth / 2 + 10, yPosition);
    doc.setFont("helvetica", "normal");
    doc.text(`$${data.valorDeclarado.toLocaleString()}`, pageWidth / 2 + 45, yPosition);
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
    const observacionesLines = doc.splitTextToSize(data.observaciones, pageWidth - margin * 2);
    doc.text(observacionesLines, margin, yPosition);
    yPosition += (observacionesLines.length * 5);
  }

  // ========== FIRMAS ==========
  yPosition = pageHeight - 60; // Posicionar en la parte inferior

  // Línea de separación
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
  doc.text("Firma del Transportador", margin + 30, yPosition, { align: "center" });
  yPosition += 4;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(data.conductorNombre, margin + 30, yPosition, { align: "center" });
  yPosition += 3;
  doc.text(`C.C. ${data.conductorCedula}`, margin + 30, yPosition, { align: "center" });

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
  doc.text(`NIT: ${data.empresaNit}`, firmaX + 30, yPosition, { align: "center" });

  // ========== FOOTER ==========
  const footerY = pageHeight - 10;
  doc.setFontSize(7);
  doc.setTextColor(128, 128, 128);
  doc.text(
    `Documento generado electrónicamente el ${new Date().toLocaleString("es-CO")}`,
    pageWidth / 2,
    footerY,
    { align: "center" }
  );

  return doc;
};

export const downloadOrdenCargaPDF = (data: OrdenCargaData, filename: string = "orden_carga.pdf") => {
  const doc = generateOrdenCargaPDF(data);
  doc.save(filename);
};

export const getOrdenCargaPDFBlob = (data: OrdenCargaData): Blob => {
  const doc = generateOrdenCargaPDF(data);
  return doc.output("blob");
};
