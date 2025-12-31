"use client";

import React, { useState, useEffect } from "react";
import {
  Loader2,
  ArrowRight,
  ArrowLeft,
  Check,
  Send,
  AlertTriangle,
  User,
  Truck,
  Route as RouteIcon,
  Package,
  FileText,
} from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Driver } from "../../../../types/driver";
import { Vehicle } from "../../../../types/vehicle";
import { Route } from "../../../../types/route";
import { getDrivers } from "../../../../lib/services/drivers";
import { createClient } from "../../../../lib/supabase";
import { useRouter } from "next/navigation";
import { createDespachoWithPDF } from "../../../actions/despachos/createDespachoWithPDF";

// Obtener vehículos de la base de datos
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

const getRutas = async (): Promise<Route[]> => {
  const supabase = createClient();
  try {
    const { data, error } = await supabase.from("rutas").select("*");
    if (error) throw error;
    return data as Route[];
  } catch (error) {
    console.error("Error fetching rutas:", error);
    return [];
  }
};

interface FormData {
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

  observaciones: string;
}

function StepIndicator({ currentStep }: { currentStep: number }) {
  const steps = ["Transporte", "Carga y Actores", "Revisión"];
  return (
    <ol className="flex items-center w-full text-sm font-medium text-center text-gray-500 mb-8">
      {steps.map((step, index) => (
        <li
          key={step}
          className={`flex md:w-full items-center ${
            index < steps.length - 1
              ? "after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-200 after:border-1 after:inline-block"
              : ""
          } ${index < currentStep ? "text-primary" : ""}`}
        >
          <span
            className={`flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${
              index < currentStep
                ? "bg-primary text-primary-foreground"
                : "bg-slate-100 dark:bg-slate-700"
            }`}
          >
            {index + 1 < currentStep ? (
              <Check className="w-5 h-5" />
            ) : (
              index + 1
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function NewDispatchWizard({ closeModal }: { closeModal: () => void }) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<FormData>>({
    peso_kg: 0,
    valor_declarado: 0,
    valor_flete: 0,
    remitente_id: "",
    destinatario_id: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [rutas, setRutas] = useState<Route[]>([]);

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const [driversData, vehiclesData, rutasData] = await Promise.all([
          getDrivers(),
          getVehicles(),
          getRutas(),
        ]);
        setDrivers(driversData);
        setVehicles(vehiclesData);
        setRutas(rutasData);
      } catch (err) {
        setError("Error al cargar datos iniciales. Intente de nuevo.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  const updateField = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      if (
        !formData.conductor_id ||
        !formData.vehiculo_id ||
        !formData.ruta_id
      ) {
        throw new Error("Faltan datos necesarios");
      }

      const payload = {
        conductor_id: formData.conductor_id,
        vehiculo_id: formData.vehiculo_id,
        ruta_id: formData.ruta_id,
        descripcion_carga: formData.descripcion_carga || "",
        peso_kg: formData.peso_kg || 0,
        valor_declarado: formData.valor_declarado || 0,
        remitente_nombre: formData.remitente_nombre || "",
        remitente_id: formData.remitente_id || "",
        destinatario_nombre: formData.destinatario_nombre || "",
        destinatario_id: formData.destinatario_id || "",
        direccion_entrega: formData.direccion_entrega || "",
        valor_flete: formData.valor_flete || 0,
        observaciones: formData.observaciones || "",
      };

      console.log("=== DEBUG: Payload completo ===", payload);

      const result = await createDespachoWithPDF(payload);

      console.log("=== DEBUG: Resultado recibido ===", result);

      if (!result) {
        throw new Error("No se recibió respuesta del servidor");
      }

      if (!result.success) {
        throw new Error(
          result.error || "Error desconocido al crear el despacho",
        );
      }

      alert(
        `✅ Despacho creado exitosamente\n\n` +
          `📄 Orden de carga: ${result.numeroOrden}\n` +
          `📦 Remesa: ${result.remesaConsecutivo}\n` +
          `📋 Manifiesto: ${result.manifestoNumero}`,
      );
      closeModal();
      router.push(`/dashboard/despachos/${result.despachoId}`);
    } catch (err) {
      console.error("=== ERROR COMPLETO ===", err);
      console.error("Error stack:", (err as Error).stack);
      setError((err as Error).message || "Error desconocido");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    if (isLoading) {
      return (
        <div className="h-80 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      );
    }

    switch (step) {
      case 1:
        return (
          <div className="space-y-4 animate-in fade-in">
            <h3 className="font-semibold text-lg">Paso 1: Transporte</h3>

            <div>
              <label className="text-sm font-medium">Conductor *</label>
              <select
                onChange={(e) => updateField("conductor_id", e.target.value)}
                value={formData.conductor_id || ""}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Seleccione un conductor...</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.nombre} - CC: {d.cedula}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Vehículo *</label>
              <select
                onChange={(e) => updateField("vehiculo_id", e.target.value)}
                value={formData.vehiculo_id || ""}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Seleccione un vehículo...</option>
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.placa} - {v.marca} {v.modelo}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Ruta *</label>
              <select
                onChange={(e) => updateField("ruta_id", e.target.value)}
                value={formData.ruta_id || ""}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Seleccione una ruta...</option>
                {rutas.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.origen} → {r.destino} ({r.distancia_km} km)
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-4 flex justify-end">
              <Button
                onClick={handleNext}
                disabled={
                  !formData.conductor_id ||
                  !formData.vehiculo_id ||
                  !formData.ruta_id
                }
              >
                Siguiente <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4 animate-in fade-in">
            <h3 className="font-semibold text-lg">Paso 2: Carga y Actores</h3>

            {/* CARGA */}
            <div className="border rounded-lg p-4 space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Package className="h-4 w-4" /> Información de la Carga
              </h4>

              <div>
                <label className="text-sm font-medium">Descripción *</label>
                <textarea
                  onChange={(e) =>
                    updateField("descripcion_carga", e.target.value)
                  }
                  value={formData.descripcion_carga || ""}
                  className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Productos de ferretería, electrodomésticos, etc."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium">Peso (kg) *</label>
                  <input
                    type="number"
                    onChange={(e) =>
                      updateField("peso_kg", parseFloat(e.target.value) || 0)
                    }
                    value={formData.peso_kg || ""}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Valor declarado *
                  </label>
                  <input
                    type="number"
                    onChange={(e) =>
                      updateField(
                        "valor_declarado",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                    value={formData.valor_declarado || ""}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="$0"
                    min="0"
                  />
                </div>
              </div>
            </div>

            {/* REMITENTE Y DESTINATARIO */}
            <div className="border rounded-lg p-4 space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <User className="h-4 w-4" /> Remitente y Destinatario
              </h4>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium">
                    Remitente nombre *
                  </label>
                  <input
                    type="text"
                    onChange={(e) =>
                      updateField("remitente_nombre", e.target.value)
                    }
                    value={formData.remitente_nombre || ""}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="Empresa ABC SAS"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Remitente NIT/CC *
                  </label>
                  <input
                    type="text"
                    onChange={(e) =>
                      updateField("remitente_id", e.target.value)
                    }
                    value={formData.remitente_id || ""}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="900123456"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Destinatario nombre *
                  </label>
                  <input
                    type="text"
                    onChange={(e) =>
                      updateField("destinatario_nombre", e.target.value)
                    }
                    value={formData.destinatario_nombre || ""}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="Distribuidora XYZ"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Destinatario NIT/CC *
                  </label>
                  <input
                    type="text"
                    onChange={(e) =>
                      updateField("destinatario_id", e.target.value)
                    }
                    value={formData.destinatario_id || ""}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="800456789"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Dirección de entrega *
                </label>
                <input
                  type="text"
                  onChange={(e) =>
                    updateField("direccion_entrega", e.target.value)
                  }
                  value={formData.direccion_entrega || ""}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Calle 45 # 67-89, Oficina 302"
                />
              </div>
            </div>

            {/* VALOR FLETE Y OBSERVACIONES */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium">Valor del flete *</label>
                <input
                  type="number"
                  onChange={(e) =>
                    updateField("valor_flete", parseFloat(e.target.value) || 0)
                  }
                  value={formData.valor_flete || ""}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="$0"
                  min="0"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Observaciones</label>
                <input
                  type="text"
                  onChange={(e) => updateField("observaciones", e.target.value)}
                  value={formData.observaciones || ""}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Notas adicionales..."
                />
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Anterior
              </Button>
              <Button
                onClick={handleNext}
                disabled={
                  !formData.descripcion_carga ||
                  !formData.peso_kg ||
                  !formData.remitente_nombre ||
                  !formData.remitente_id ||
                  !formData.destinatario_nombre ||
                  !formData.destinatario_id ||
                  !formData.direccion_entrega ||
                  !formData.valor_flete
                }
              >
                Revisar <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 3:
        const conductor = drivers.find((d) => d.id === formData.conductor_id);
        const vehiculo = vehicles.find((v) => v.id === formData.vehiculo_id);
        const ruta = rutas.find((r) => r.id === formData.ruta_id);

        return (
          <div className="space-y-4 animate-in fade-in">
            <h3 className="font-semibold text-lg">Paso 3: Revisión</h3>

            <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded-md text-sm border border-blue-200">
              <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                📄 Se generarán automáticamente:
              </p>
              <ul className="list-disc list-inside text-blue-800 dark:text-blue-200 space-y-1">
                <li>Orden de Carga (PDF)</li>
                <li>Remesa RNDC</li>
                <li>Manifiesto de Carga</li>
              </ul>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg border space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 text-muted-foreground" />
                <strong>Conductor:</strong> {conductor?.nombre}
              </div>
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 text-muted-foreground" />
                <strong>Vehículo:</strong> {vehiculo?.placa} - {vehiculo?.marca}
              </div>
              <div className="flex items-center gap-3">
                <RouteIcon className="h-4 w-4 text-muted-foreground" />
                <strong>Ruta:</strong> {ruta?.origen} → {ruta?.destino}
              </div>
              <div className="flex items-center gap-3">
                <Package className="h-4 w-4 text-muted-foreground" />
                <strong>Carga:</strong> {formData.descripcion_carga} (
                {formData.peso_kg} kg)
              </div>
              <div className="flex items-center gap-3 pl-7">
                <strong>Valor:</strong> $
                {formData.valor_declarado?.toLocaleString()}
              </div>
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <strong>Remitente:</strong> {formData.remitente_nombre}
              </div>
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <strong>Destinatario:</strong> {formData.destinatario_nombre}
              </div>
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <strong>Flete:</strong> $
                {formData.valor_flete?.toLocaleString()}
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={isSubmitting}
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Anterior
              </Button>
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Send className="mr-2 h-4 w-4" />
                )}
                Crear Despacho Completo
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-2">
      <StepIndicator currentStep={step} />
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm mb-4 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" /> {error}
        </div>
      )}
      {renderStep()}
    </div>
  );
}
