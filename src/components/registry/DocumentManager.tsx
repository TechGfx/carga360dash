"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  UploadCloud,
  FileText,
  CheckCircle,
  AlertTriangle,
  Clock,
  Loader2,
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { listDocumentosByEntity } from "../../lib/services/documentRegistry.service";
import {
  Documento,
  EntidadTipo,
  EstadoVerificacionDocumento,
} from "../../types/document";
import { UploadDocumentModal } from "../../app/dashboard/documents/components/UploadDocumentModal";

interface DocumentManagerProps {
  entityId: string;
  entityType: EntidadTipo;
}

export function DocumentManager({
  entityId,
  entityType,
}: DocumentManagerProps) {
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const fetchDocuments = useCallback(async () => {
    if (!entityId) return;
    setIsLoading(true);
    try {
      const data = await listDocumentosByEntity(entityId, entityType);
      setDocumentos(data);
    } catch (error) {
      console.error("Error fetching documents:", error);
      setDocumentos([]); // Set to empty on error
    } finally {
      setIsLoading(false);
    }
  }, [entityId, entityType]);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const getStatusProps = (estado?: EstadoVerificacionDocumento) => {
    switch (estado) {
      case "valido":
        return {
          icon: <CheckCircle className="h-4 w-4 text-green-500" />,
          text: "Válido",
          color: "success" as const,
        };
      case "proximo_a_vencer":
        return {
          icon: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
          text: "Próximo a Vencer",
          color: "warning" as const,
        };
      case "vencido":
        return {
          icon: <AlertTriangle className="h-4 w-4 text-red-500" />,
          text: "Vencido",
          color: "destructive" as const,
        };
      default:
        return {
          icon: <Clock className="h-4 w-4 text-gray-500" />,
          text: "Pendiente",
          color: "neutral" as const,
        };
    }
  };

  return (
    <>
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Gestión de documentos asociados a esta entidad.
          </p>
          <Button variant="outline" onClick={() => setIsUploadModalOpen(true)}>
            <UploadCloud className="mr-2 h-4 w-4" /> Subir Documento
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-40">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="border rounded-lg overflow-hidden">
            {documentos.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground text-sm">
                No hay documentos para esta entidad.
              </div>
            ) : (
              <ul className="divide-y">
                {documentos.map((doc) => {
                  const status = getStatusProps(
                    doc.latest_validation?.estado_verificacion,
                  );
                  return (
                    <li
                      key={doc.id}
                      className="p-3 flex items-center justify-between hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-semibold text-sm">
                            {doc.nombre_documento}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {doc.fecha_vencimiento
                              ? `Vence: ${doc.fecha_vencimiento}`
                              : "No vence"}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={status.color}
                        className="flex items-center gap-1.5"
                      >
                        {status.icon}
                        {status.text}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>
      <UploadDocumentModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={fetchDocuments} // Re-fetch documents on success
        entityId={entityId}
        entityType={entityType}
      />
    </>
  );
}
