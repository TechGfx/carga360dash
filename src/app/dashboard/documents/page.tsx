// src/app/dashboard/documents/page.tsx
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Loader2,
  Search,
  FileUp,
  Filter,
  FileText,
  Eye,
  Download,
  Calendar,
  User,
  Truck,
  AlertCircle,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { listAllDocuments } from "../../../lib/services/documentRegistry.service";
import { Documento, EntidadTipo } from "../../../types/document";
import { UploadDocumentModal } from "./components/UploadDocumentModal";
import { createClient } from "../../../lib/supabase";

type DocumentoConEntidad = Documento & {
  entidad_nombre?: string;
};

export default function DocumentRegistryPage() {
  const [documents, setDocuments] = useState<DocumentoConEntidad[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<DocumentoConEntidad | null>(
    null,
  );
  const [activeTab, setActiveTab] = useState<"conductor" | "vehiculo">(
    "conductor",
  );
  const [searchTerm, setSearchTerm] = useState("");

  const fetchDocs = useCallback(async () => {
    setIsLoading(true);
    try {
      const supabase = createClient();

      console.log("=== INICIANDO CARGA DE DOCUMENTOS ===");

      // Primero, intentar cargar documentos con JOINs
      const { data: docsData, error } = await supabase
        .from("documentos")
        .select(
          `
          *,
          conductor:conductores(nombre, cedula),
          vehiculo:vehiculos(placa, marca)
        `,
        )
        .order("created_at", { ascending: false });

      console.log("Query ejecutado. Error:", error);
      console.log("Datos recibidos:", docsData);
      console.log("Total documentos:", docsData?.length || 0);

      if (error) {
        console.error("Error en query con JOINs:", error);

        // Fallback: Intentar sin JOINs
        console.log("Intentando query sin JOINs...");
        const { data: simpleDocs, error: simpleError } = await supabase
          .from("documentos")
          .select("*")
          .order("created_at", { ascending: false });

        console.log("Query simple - Error:", simpleError);
        console.log("Query simple - Datos:", simpleDocs);

        if (simpleError) throw simpleError;

        // Mapear documentos simples
        const mappedSimple: DocumentoConEntidad[] = (simpleDocs || []).map(
          (doc: any) => ({
            ...doc,
            entidad_nombre: doc.entidad_id?.substring(0, 8) || "N/A",
          }),
        );

        console.log("Documentos mapeados (sin JOINs):", mappedSimple);
        setDocuments(mappedSimple);
        return;
      }

      // Map data to include entity name
      const mappedDocs: DocumentoConEntidad[] = (docsData || []).map(
        (doc: any) => {
          const mapped = {
            ...doc,
            entidad_nombre:
              doc.conductor?.nombre || doc.vehiculo?.placa || "N/A",
            storage_path: doc.storage_path || null,
          };
          console.log("Documento mapeado:", {
            id: mapped.id,
            nombre: mapped.nombre_documento,
            entidad: mapped.entidad_nombre,
            storage: mapped.storage_path,
          });
          return mapped;
        },
      );

      console.log("=== TOTAL DOCUMENTOS CARGADOS:", mappedDocs.length, "===");
      setDocuments(mappedDocs);
    } catch (err) {
      console.error("=== ERROR CRÍTICO ===");
      console.error("Error completo:", err);
      console.error("Tipo de error:", typeof err);
      console.error("Stack:", (err as Error).stack);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocs();
  }, [fetchDocs]);

  const handleUploadSuccess = () => {
    fetchDocs();
    setIsUploadModalOpen(false);
  };

  // Filter documents by active tab and search term
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesTab = doc.entidad_tipo === activeTab;
      const matchesSearch =
        searchTerm === "" ||
        doc.nombre_documento.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.entidad_nombre?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [documents, activeTab, searchTerm]);

  // Get document status based on expiry date
  const getDocumentStatus = (doc: DocumentoConEntidad) => {
    if (!doc.fecha_vencimiento)
      return { status: "sin_vencimiento", color: "bg-gray-100 text-gray-800" };

    const today = new Date();
    const expiryDate = new Date(doc.fecha_vencimiento);
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0)
      return { status: "vencido", color: "bg-red-100 text-red-800" };
    if (diffDays <= 30)
      return {
        status: "próximo a vencer",
        color: "bg-yellow-100 text-yellow-800",
      };
    return { status: "vigente", color: "bg-green-100 text-green-800" };
  };

  // Get signed URL for private bucket access
  const getSignedUrl = async (storagePath: string): Promise<string | null> => {
    if (!storagePath) return null;

    try {
      const supabase = createClient();
      const { data, error } = await supabase.storage
        .from("documentos")
        .createSignedUrl(storagePath, 3600); // URL válida por 1 hora

      if (error) {
        console.error("Error creando signed URL:", error);
        return null;
      }

      return data.signedUrl;
    } catch (err) {
      console.error("Error getting signed URL:", err);
      return null;
    }
  };

  // Download document with proper error handling for private bucket
  const handleDownload = async (doc: DocumentoConEntidad) => {
    if (!doc.storage_path) {
      alert("Este documento no tiene archivo asociado");
      return;
    }

    try {
      const supabase = createClient();

      console.log("Descargando documento:", doc.storage_path);

      // Download from private bucket
      const { data, error } = await supabase.storage
        .from("documentos")
        .download(doc.storage_path);

      if (error) {
        console.error("Error descargando:", error);

        // Intentar con signed URL si falla la descarga directa
        console.log("Intentando con signed URL...");
        const { data: signedData, error: signedError } = await supabase.storage
          .from("documentos")
          .createSignedUrl(doc.storage_path, 60);

        if (signedError || !signedData) {
          alert(
            `Error al descargar: ${error.message}\n\nVerifica que tienes permisos para acceder a este documento.`,
          );
          return;
        }

        // Descargar usando signed URL
        window.open(signedData.signedUrl, "_blank");
        return;
      }

      // Create download link
      const url = window.URL.createObjectURL(data);
      const a = document.createElement("a");
      a.href = url;
      a.download = doc.nombre_documento + ".pdf";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      console.log("✓ Documento descargado exitosamente");
    } catch (err) {
      console.error("Error crítico:", err);
      alert(
        "Error al descargar el documento. Verifica tu conexión y permisos.",
      );
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex justify-between pb-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2 text-sm">
          <p className="font-semibold text-yellow-800">
            🔍 Debug: {documents.length} documentos cargados
          </p>
          <p className="text-yellow-700 text-xs">
            Revisa la consola del navegador (F12) para más detalles
          </p>
        </div>
        <Button
          onClick={() => setIsUploadModalOpen(true)}
          className="gap-2 shadow-lg shadow-primary/20"
          size="lg"
        >
          <FileUp className="h-5 w-5" />
          Subir Documento
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 border-b">
        <button
          onClick={() => setActiveTab("conductor")}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 transition-colors ${
            activeTab === "conductor"
              ? "border-primary text-primary font-semibold"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <User className="h-4 w-4" />
          Conductores
          <Badge variant="secondary" className="ml-1">
            {documents.filter((d) => d.entidad_tipo === "conductor").length}
          </Badge>
        </button>
        <button
          onClick={() => setActiveTab("vehiculo")}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 transition-colors ${
            activeTab === "vehiculo"
              ? "border-primary text-primary font-semibold"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Truck className="h-4 w-4" />
          Vehículos
          <Badge variant="secondary" className="ml-1">
            {documents.filter((d) => d.entidad_tipo === "vehiculo").length}
          </Badge>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar por nombre de documento o entidad..."
          className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Grid View */}
      {filteredDocuments.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg bg-muted/30">
          <FileText className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">No hay documentos</h3>
          <p className="text-sm text-muted-foreground">
            {searchTerm
              ? "No se encontraron documentos con ese criterio"
              : `No hay documentos para ${activeTab === "conductor" ? "conductores" : "vehículos"} aún`}
          </p>
          <Button
            onClick={() => setIsUploadModalOpen(true)}
            variant="outline"
            className="mt-4"
          >
            <FileUp className="h-4 w-4 mr-2" />
            Subir Primer Documento
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredDocuments.map((doc) => {
            const statusInfo = getDocumentStatus(doc);
            return (
              <div
                key={doc.id}
                className="group relative bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 hover:scale-[1.02] cursor-pointer"
                onClick={() => setSelectedDoc(doc)}
              >
                {/* Preview Section */}
                <div className="aspect-[4/3] bg-muted/30 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/20">
                    <FileText className="h-20 w-20 text-primary/40" />
                    {doc.storage_path && (
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <Eye className="h-8 w-8 text-white" />
                      </div>
                    )}
                    {!doc.storage_path && (
                      <div className="absolute bottom-2 left-2 right-2 bg-yellow-500/90 text-white text-xs px-2 py-1 rounded">
                        Sin archivo
                      </div>
                    )}
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-2 right-2">
                    <Badge className={`text-xs ${statusInfo.color}`}>
                      {statusInfo.status}
                    </Badge>
                  </div>
                </div>

                {/* Document Info */}
                <div className="p-4 space-y-2">
                  <h3 className="font-semibold text-sm line-clamp-1">
                    {doc.nombre_documento}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {activeTab === "conductor" ? (
                      <User className="h-3 w-3" />
                    ) : (
                      <Truck className="h-3 w-3" />
                    )}
                    <span className="truncate">{doc.entidad_nombre}</span>
                  </div>

                  {doc.fecha_vencimiento && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>
                        Vence:{" "}
                        {new Date(doc.fecha_vencimiento).toLocaleDateString(
                          "es-CO",
                        )}
                      </span>
                    </div>
                  )}

                  <div className="pt-2 border-t flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDoc(doc);
                      }}
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Ver
                    </Button>
                    {doc.storage_path && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(doc);
                        }}
                      >
                        <Download className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Modal */}
      <UploadDocumentModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />

      {/* Document Preview Modal */}
      <Dialog open={!!selectedDoc} onOpenChange={() => setSelectedDoc(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedDoc?.nombre_documento}</DialogTitle>
          </DialogHeader>
          {selectedDoc && (
            <div className="space-y-4">
              {/* Document Details */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
                <div>
                  <p className="text-xs text-muted-foreground">Entidad</p>
                  <p className="text-sm font-medium">
                    {selectedDoc.entidad_nombre}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Tipo</p>
                  <p className="text-sm font-medium capitalize">
                    {selectedDoc.entidad_tipo}
                  </p>
                </div>
                {selectedDoc.fecha_vencimiento && (
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Fecha de Vencimiento
                    </p>
                    <p className="text-sm font-medium">
                      {new Date(
                        selectedDoc.fecha_vencimiento,
                      ).toLocaleDateString("es-CO")}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-muted-foreground">Estado</p>
                  <Badge
                    className={`text-xs ${getDocumentStatus(selectedDoc).color}`}
                  >
                    {getDocumentStatus(selectedDoc).status}
                  </Badge>
                </div>
              </div>

              {/* Document Preview */}
              {selectedDoc.storage_path ? (
                <div className="space-y-2">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
                    <p className="font-semibold text-blue-800">
                      ℹ️ Información del archivo
                    </p>
                    <p className="text-blue-700 text-xs">
                      Ruta: {selectedDoc.storage_path}
                    </p>
                    <p className="text-blue-700 text-xs mt-1">
                      🔒 Acceso seguro con bucket privado
                    </p>
                  </div>
                  <div className="border rounded-lg overflow-hidden bg-muted/30 min-h-[400px] flex items-center justify-center">
                    <div className="text-center p-8">
                      <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-sm font-medium mb-2">
                        Documento disponible para descarga
                      </p>
                      <p className="text-xs text-muted-foreground mb-4">
                        Por seguridad, usa el botón de descarga para ver el
                        archivo
                      </p>
                      <Button onClick={() => handleDownload(selectedDoc)}>
                        <Download className="h-4 w-4 mr-2" />
                        Descargar Documento
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border rounded-lg p-8 text-center">
                  <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm">
                    Este documento no tiene archivo asociado
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setSelectedDoc(null)}>
                  Cerrar
                </Button>
                {selectedDoc.storage_path && (
                  <Button onClick={() => handleDownload(selectedDoc)}>
                    <Download className="h-4 w-4 mr-2" />
                    Descargar
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
