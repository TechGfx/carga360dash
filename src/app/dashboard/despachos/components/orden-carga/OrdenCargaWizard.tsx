"use client";

import React, { useState, useCallback, useEffect } from "react";
import { ResumenOrdenCarga } from "./ResumenOrdenCarga";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Save,
  X,
  AlertTriangle,
  Check,
  PartyPopper,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  crearOrdenBorrador,
  actualizarOrden,
  confirmarOrden,
  OrdenCargaPayload,
} from "@/lib/services/ordenesCarga.service";
import { findOrCreateCliente } from "@/lib/services/clientes.service";
import { getDrivers } from "@/lib/services/drivers";
import { getVehicles } from "@/lib/services/vehicles";
import type { Driver } from "@/types/driver";
import type { Vehicle } from "@/types/vehicle";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// --- Step Components ---
import { Step1_DatosBasicos } from "./steps/Step1_DatosBasicos";
import { Step2_Carga } from "./steps/Step2_Carga";
import { Step3_Operacion } from "./steps/Step3_Operacion";
import { Step4_Asignacion } from "./steps/Step4_Asignacion";
import { Step5_Comercial } from "./steps/Step5_Comercial";

const Step6_Revision = ({ validationErrors }) => (
  <div className="space-y-6">
    <div>
      <h3 className="text-xl font-bold">Revisión Final</h3>
      <p className="text-muted-foreground">
        Verifica que toda la información sea correcta antes de confirmar.
      </p>
    </div>

    {Object.keys(validationErrors).length > 0 ? (
      <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
        <h4 className="font-bold text-destructive flex items-center gap-2">
          <AlertTriangle size={16} /> Campos Requeridos Faltantes
        </h4>
        <ul className="list-disc list-inside mt-2 pl-2 text-sm text-destructive/90 space-y-1">
          {Object.entries(validationErrors).map(([key, value]) => (
            <li key={key}>{value as string}</li>
          ))}
        </ul>
      </div>
    ) : (
      <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
        <h4 className="font-bold text-green-600 flex items-center gap-2">
          <Check size={16} /> ¡Todo en orden!
        </h4>
        <p className="text-sm text-green-700/90 mt-1">
          La orden de carga está completa y lista para ser confirmada.
        </p>
      </div>
    )}

    <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
      <h4 className="font-bold text-amber-700 dark:text-amber-300">
        Advertencia Legal
      </h4>
      <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">
        Una vez confirmada, la orden no podrá ser editada. La generación del
        manifiesto y remesa será el siguiente paso.{" "}
        <strong>
          Esta Orden de Carga no reemplaza el Manifiesto de Carga.
        </strong>
      </p>
    </div>
  </div>
);

const STEPS = [
  {
    number: 1,
    title: "Básicos",
    component: Step1_DatosBasicos,
    fields: [
      "remitente_nombre",
      "remitente_identificacion",
      "destinatario_nombre",
      "destinatario_identificacion",
      "tipo_operacion",
    ],
  },
  {
    number: 2,
    title: "Carga",
    component: Step2_Carga,
    fields: ["descripcion_detallada", "peso_kg"],
  },
  {
    number: 3,
    title: "Operación",
    component: Step3_Operacion,
    fields: ["origen", "destino"],
  },
  { number: 4, title: "Asignación", component: Step4_Asignacion, fields: [] },
  {
    number: 5,
    title: "Comercial",
    component: Step5_Comercial,
    fields: ["valor_flete"],
  },
  { number: 6, title: "Revisión", component: Step6_Revision, fields: [] },
];

const fieldLabels = {
  remitente_nombre: "Nombre del Remitente",
  remitente_identificacion: "NIT/Cédula del Remitente",
  destinatario_nombre: "Nombre del Destinatario",
  destinatario_identificacion: "NIT/Cédula del Destinatario",
  tipo_operacion: "Tipo de Operación",
  descripcion_detallada: "Descripción de la Mercancía",
  peso_kg: "Peso (kg)",
  origen: "Origen (Ciudad/Dirección)",
  destino: "Destino (Ciudad/Dirección)",
  valor_flete: "Valor del Flete",
};

function Stepper({ currentStep, onStepClick, validationErrors, formData }) {
  const stepFields = STEPS.map((s) => s.fields);
  const stepHasErrors = stepFields.map((fields) =>
    fields.some((f) => validationErrors[f]),
  );

  return (
    <div className="flex items-center justify-between w-full py-2">
      {STEPS.map(({ number, title }, index) => {
        const isCompleted = number < currentStep;
        const isCurrent = number === currentStep;
        const hasError = stepHasErrors[index];

        return (
          <React.Fragment key={number}>
            <button
              onClick={() => onStepClick(number)}
              className="flex flex-col items-center justify-center text-center gap-2 cursor-pointer group w-20"
            >
              <div
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-all border-2",
                  isCurrent
                    ? "bg-primary border-primary text-primary-foreground scale-110"
                    : hasError
                      ? "bg-destructive/20 border-destructive text-destructive"
                      : isCompleted
                        ? "bg-green-600/80 border-green-600/80 text-white"
                        : "bg-gray-100 dark:bg-gray-800 border-transparent",
                )}
              >
                {hasError ? (
                  <AlertTriangle size={20} />
                ) : isCompleted ? (
                  <Check size={20} />
                ) : (
                  number
                )}
              </div>
              <span
                className={cn(
                  "text-xs font-medium transition-all max-w-full truncate",
                  isCurrent
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              >
                {title}
              </span>
            </button>
            {index < STEPS.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-0.5 mx-2",
                  isCompleted || isCurrent ? "bg-primary" : "bg-border",
                )}
              ></div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function OrdenCargaWizard({
  closeModal,
  initialData,
}: {
  closeModal: () => void;
  initialData?: any;
}) {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>(
    initialData || { estado: "Borrador" },
  );
  const [ordenId, setOrdenId] = useState<string | null>(
    initialData?.id || null,
  );

  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{
    [key: string]: string;
  }>({});
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [driversData, vehiclesData] = await Promise.all([
          getDrivers(),
          getVehicles(),
        ]);
        setDrivers(driversData || []);
        setVehicles(vehiclesData || []);
      } catch (e: any) {
        setError("No se pudieron cargar los datos iniciales. " + e.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const CurrentStepComponent = STEPS[step - 1].component;

  const updateFormData = useCallback(
    (field: string, value: any) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (validationErrors[field]) {
        setValidationErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }
    },
    [validationErrors],
  );

  const runSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      let savedOrder;
      if (!ordenId) {
        const {
          remitente_nombre,
          remitente_identificacion,
          destinatario_nombre,
          destinatario_identificacion,
        } = formData;
        if (
          remitente_nombre &&
          remitente_identificacion &&
          destinatario_nombre &&
          destinatario_identificacion
        ) {
          const [remitente, destinatario] = await Promise.all([
            findOrCreateCliente({
              nombre: remitente_nombre,
              identificacion: remitente_identificacion,
            }),
            findOrCreateCliente({
              nombre: destinatario_nombre,
              identificacion: destinatario_identificacion,
            }),
          ]);
          const payload: Partial<OrdenCargaPayload> = {
            ...formData,
            remitente_id: remitente.id,
            destinatario_id: destinatario.id,
          };
          savedOrder = await crearOrdenBorrador(payload);
          setOrdenId(savedOrder.id);
          setFormData(savedOrder);
          setSuccess(
            `Borrador creado: Orden de Carga ${savedOrder.numero_orden}.`,
          );
        } else {
          throw new Error(
            "Complete los datos del remitente y destinatario para poder guardar.",
          );
        }
      } else {
        savedOrder = await actualizarOrden(ordenId, formData);
        setFormData(savedOrder);
        setSuccess("Progreso guardado exitosamente.");
      }
    } catch (e: any) {
      console.error(e);
      setError(e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleStepClick = (stepNumber: number) => {
    if (stepNumber === step) return;
    setStep(stepNumber);
  };

  const handleConfirm = async () => {
    // ... validation logic
  };

  return (
    <>
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-border/40">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold">Asistente de Orden de Carga</h3>
          </div>
          <Stepper
            currentStep={step}
            onStepClick={handleStepClick}
            validationErrors={validationErrors}
            formData={formData}
          />
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div className="w-[70%] h-full">
            <ScrollArea className="h-full p-8">
              {isLoading ? (
                <div className="flex items-center justify-center h-[400px]">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <>
                  {error && (
                    <div className="mb-4 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive font-semibold flex items-center gap-3">
                      <AlertTriangle size={18} />
                      {error}
                    </div>
                  )}
                  {success && (
                    <div className="mb-4 p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 font-semibold flex items-center gap-3">
                      <PartyPopper size={18} />
                      {success}
                    </div>
                  )}
                  <CurrentStepComponent
                    data={formData}
                    updateField={updateFormData}
                    drivers={drivers}
                    vehicles={vehicles}
                    validationErrors={validationErrors}
                  />
                </>
              )}
            </ScrollArea>
          </div>
          <div className="w-[30%] h-full">
            <ResumenOrdenCarga data={formData} />
          </div>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-border/40 flex justify-between items-center">
          <div>
            <Button variant="outline" onClick={runSave} disabled={isSaving}>
              {isSaving ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Guardar Borrador
            </Button>
          </div>
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => handleStepClick(step - 1)}
              disabled={step === 1 || isSaving}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Anterior
            </Button>
            {step < STEPS.length ? (
              <Button
                onClick={() => handleStepClick(step + 1)}
                disabled={isSaving}
              >
                Siguiente
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleConfirm} disabled={isSaving}>
                {isSaving ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Check className="h-4 w-4 mr-2" />
                )}
                Confirmar Orden
              </Button>
            )}
          </div>
        </div>
      </div>

      <AlertDialog open={showCancelConfirm} onOpenChange={setShowCancelConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Salir del asistente?</AlertDialogTitle>
            <AlertDialogDescription>
              Cualquier cambio no guardado se perderá.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Continuar Editando</AlertDialogCancel>
            <AlertDialogAction onClick={closeModal}>Salir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
