"use client";

import React, { useState, useEffect, useRef } from "react";
import { Loader2, UploadCloud, CheckCircle } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../../components/ui/dialog";
import { EntidadTipo, Documento } from "../../../../types/document";
import { Driver } from "../../../../types/driver";
import { Vehicle } from "../../../../types/vehicle";
import { getDrivers } from "@/lib/services/drivers";
import { createClient } from "@/lib/supabase";

// Get vehicles from Supabase
const getVehicles = async (): Promise<Vehicle[]> => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase.from("vehiculos").select("*");
    if (error) throw error;
    return data as Vehicle[];
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    return [];
  }
};

interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: () => void;
  // Pre-filled if the modal is opened from a specific entity's page
  entityId?: string;
  entityType?: EntidadTipo;
}

export function UploadDocumentModal({
  isOpen,
  onClose,
  onUploadSuccess,
  entityId: entityIdProp, // Rename props to avoid conflict with state
  entityType: entityTypeProp,
}: UploadDocumentModalProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // State for global context selection
  const [isGlobalMode, setIsGlobalMode] = useState(false);
  const [selectedEntityType, setSelectedEntityType] = useState<
    EntidadTipo | ""
  >("");
  const [selectedEntityId, setSelectedEntityId] = useState("");
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  const resetState = () => {
    setError(null);
    setIsUploading(false);
    setUploadSuccess(false);
    if (formRef.current) formRef.current.reset();
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  useEffect(() => {
    // Reset state when modal is opened
    if (isOpen) {
      resetState();
      const global = !entityIdProp || !entityTypeProp;
      setIsGlobalMode(global);

      if (global) {
        const loadEntities = async () => {
          const [driverData, vehicleData] = await Promise.all([
            getDrivers(),
            getVehicles(),
          ]);
          setDrivers(driverData);
          setVehicles(vehicleData);
        };
        loadEntities();
      }
    }
  }, [isOpen, entityIdProp, entityTypeProp]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsUploading(true);

    const supabase = createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      setError("Sesión no encontrada. Por favor, inicia sesión de nuevo.");
      setIsUploading(false);
      return;
    }

    if (!formRef.current) {
      setError("Error interno: No se encontró la referencia del formulario.");
      setIsUploading(false);
      return;
    }

    const formData = new FormData(formRef.current);
    const finalEntityType = entityTypeProp || selectedEntityType;
    const finalEntityId = entityIdProp || selectedEntityId;

    if (!finalEntityType || !finalEntityId) {
      setError("Debe seleccionar la entidad (Vehículo/Conductor).");
      setIsUploading(false);
      return;
    }

    formData.set("entityType", finalEntityType);
    formData.set("entityId", finalEntityId);

    try {
      const response = await fetch("/api/documents/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${session.access_token}` },
        body: formData,
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Ocurrió un error en el servidor.");
      }

      setUploadSuccess(true);
      onUploadSuccess(); // Refresh list in the background
    } catch (err) {
      console.error("Upload error:", err);
      setError((err as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {uploadSuccess ? "Éxito" : "Subir Nuevo Documento"}
          </DialogTitle>
          {!uploadSuccess && (
            <DialogDescription>
              Selecciona un archivo y completa los metadatos requeridos.
            </DialogDescription>
          )}
        </DialogHeader>

        {uploadSuccess ? (
          <div className="flex flex-col items-center justify-center text-center py-10">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">
              Documento Subido con Éxito
            </h3>
            <p className="text-sm text-muted-foreground">
              El documento ha sido registrado correctamente.
            </p>
            <DialogFooter className="mt-8">
              <Button
                type="button"
                variant="outline"
                onClick={() => setUploadSuccess(false)}
              >
                Subir Otro
              </Button>
              <Button type="button" onClick={handleClose}>
                Cerrar
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-4 py-4"
          >
            {error && (
              <p className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                {error}
              </p>
            )}

            {isGlobalMode && (
              <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/50">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tipo de Entidad</label>
                  <select
                    value={selectedEntityType}
                    onChange={(e) =>
                      setSelectedEntityType(e.target.value as EntidadTipo)
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="" disabled>
                      Seleccione...
                    </option>
                    <option value="conductor">Conductor</option>
                    <option value="vehiculo">Vehículo</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Entidad Específica
                  </label>
                  <select
                    value={selectedEntityId}
                    onChange={(e) => setSelectedEntityId(e.target.value)}
                    disabled={!selectedEntityType}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="" disabled>
                      Seleccione...
                    </option>
                    {selectedEntityType === "conductor" &&
                      drivers.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.nombre}
                        </option>
                      ))}
                    {selectedEntityType === "vehiculo" &&
                      vehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.placa}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Nombre del Documento
              </label>
              <select
                name="docName"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                required
              >
                <option value="">Seleccionar tipo de documento...</option>
                <optgroup label="Documentos de Conductor">
                  <option value="Licencia de Conducción">
                    Licencia de Conducción
                  </option>
                  <option value="Cédula de Ciudadanía">
                    Cédula de Ciudadanía
                  </option>
                  <option value="Examen Médico">Examen Médico</option>
                </optgroup>
                <optgroup label="Documentos de Vehículo">
                  <option value="SOAT">SOAT</option>
                  <option value="Revisión Técnico-Mecánica">
                    Revisión Técnico-Mecánica
                  </option>
                  <option value="Tarjeta de Propiedad">
                    Tarjeta de Propiedad
                  </option>
                </optgroup>
                <optgroup label="Otros Documentos">
                  <option value="Contrato">Contrato</option>
                  <option value="Póliza de Seguro">Póliza de Seguro</option>
                  <option value="Certificado">Certificado</option>
                  <option value="Otro">Otro (personalizar)</option>
                </optgroup>
              </select>
              <p className="text-xs text-muted-foreground">
                ⚠️ Selecciona el nombre exacto requerido para validación
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Archivo (PDF, PNG, JPG)
              </label>
              <input
                name="file"
                type="file"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Fecha de Vencimiento (Opcional)
              </label>
              <input
                name="expiryDate"
                type="date"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />{" "}
            </div>

            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isUploading}>
                {isUploading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <UploadCloud className="mr-2 h-4 w-4" />
                )}
                Subir y Guardar
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
