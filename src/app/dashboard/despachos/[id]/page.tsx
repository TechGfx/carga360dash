"use client";

import React, { useState, useEffect } from "react";
import {
  Loader2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Truck,
  ChevronLeft,
} from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";
import { Despacho } from "../../../../types/despacho";
import {
  getDespachoById,
  validarDespacho,
  autorizarDespacho,
} from "../../../../lib/services/despachos.service";
import { useRouter } from "next/navigation";

// Functional Validation Checklist Component
function ValidationChecklist({ despacho }: { despacho: Despacho }) {
  const { validation_snapshot, observaciones_bloqueo, estado } = despacho;

  if (estado === "bloqueado") {
    return (
      <div className="bg-destructive/10 text-destructive p-4 rounded-lg border border-destructive/20">
        <h4 className="font-bold flex items-center gap-2">
          <XCircle />
          Despacho Bloqueado
        </h4>
        <p className="text-sm mt-2">Motivos: {observaciones_bloqueo}</p>
      </div>
    );
  }

  if (
    estado === "listo" ||
    estado === "en_transito" ||
    estado === "finalizado"
  ) {
    return (
      <div className="bg-green-50 p-4 rounded-lg border border-green-200 text-green-800">
        <h4 className="font-bold flex items-center gap-2">
          <CheckCircle2 />
          Despacho Listo para Salida
        </h4>
        <p className="text-sm mt-2">
          Todos los requisitos han sido validados correctamente.
        </p>
        {validation_snapshot && (
          <div className="mt-4">
            <h5 className="text-xs font-semibold uppercase mb-2">
              Snapshot de Validación
            </h5>
            <pre className="text-xs bg-green-100 p-2 rounded overflow-auto">
              {JSON.stringify(validation_snapshot, null, 2)}
            </pre>
          </div>
        )}
      </div>
    );
  }

  // Default state: 'planificado'
  return (
    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 text-blue-800">
      <h4 className="font-bold flex items-center gap-2">
        <Clock />
        Pendiente de Validación
      </h4>
      <p className="text-sm mt-2">
        Presiona "Validar Despacho" para verificar todos los requisitos de las
        entidades asociadas.
      </p>
    </div>
  );
}

export default function DespachoDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const [despacho, setDespacho] = useState<Despacho | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetcher function
  const fetchDespacho = async () => {
    if (!params.id) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await getDespachoById(params.id);
      setDespacho(data);
    } catch (err) {
      console.error(err);
      setError(
        "No se pudo cargar el despacho. Es posible que el ID sea incorrecto o haya un problema de red.",
      );
      setDespacho(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDespacho();
  }, [params.id]);

  const handleValidate = async () => {
    if (!despacho) return;
    setIsProcessing(true);
    setError(null);
    try {
      const updatedDespacho = await validarDespacho(despacho.id);
      setDespacho(updatedDespacho);
    } catch (err) {
      console.error("Error al validar:", err);
      setError((err as Error).message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAuthorize = async () => {
    if (!despacho) return;
    setIsProcessing(true);
    setError(null);
    try {
      const updatedDespacho = await autorizarDespacho(despacho.id);
      setDespacho(updatedDespacho);
    } catch (err) {
      console.error("Error al autorizar:", err);
      setError((err as Error).message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-500 bg-red-50 p-4 rounded-md">
        <p>{error}</p>
        <Button variant="link" onClick={fetchDespacho}>
          Reintentar
        </Button>
      </div>
    );

  if (!despacho)
    return (
      <div className="text-center text-muted-foreground">
        Despacho no encontrado.
      </div>
    );

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-12">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 mb-4 text-muted-foreground"
            onClick={() => router.push("/dashboard/despachos")}
          >
            <ChevronLeft className="h-4 w-4" /> Volver a Despachos
          </Button>
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Despacho #{despacho.id.substring(0, 8).toUpperCase()}
            </h2>
            <Badge
              variant={
                despacho.estado === "listo"
                  ? "success"
                  : despacho.estado === "bloqueado"
                    ? "destructive"
                    : despacho.estado === "en_transito"
                      ? "info"
                      : "default"
              }
              className="text-sm capitalize"
            >
              {despacho.estado}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <Button
            variant="outline"
            onClick={handleValidate}
            disabled={isProcessing || despacho.estado !== "planificado"}
          >
            {isProcessing && despacho.estado === "planificado" ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-2 h-4 w-4" />
            )}
            Validar Despacho
          </Button>
          <Button
            onClick={handleAuthorize}
            disabled={isProcessing || despacho.estado !== "listo"}
            className="shadow-lg shadow-primary/20"
          >
            {isProcessing && despacho.estado === "listo" ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Truck className="mr-2 h-4 w-4" />
            )}
            Autorizar Salida
          </Button>
        </div>
      </div>

      {error && (
        <div className="text-center text-red-500 bg-red-50 p-3 rounded-md animate-in fade-in">
          {error}
        </div>
      )}

      <div className="bg-card p-6 rounded-lg border shadow-sm">
        <h3 className="font-bold text-lg mb-4">
          Checklist de Validación ("Pre-vuelo")
        </h3>
        <ValidationChecklist despacho={despacho} />
      </div>

      <div className="bg-card p-6 rounded-lg border shadow-sm">
        <h3 className="font-bold text-lg mb-6">Recursos Orquestados</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <p>
            <strong className="text-muted-foreground block">
              Vehículo ID:
            </strong>{" "}
            {despacho.vehiculo_id}
          </p>
          <p>
            <strong className="text-muted-foreground block">
              Conductor ID:
            </strong>{" "}
            {despacho.conductor_id}
          </p>
          <p>
            <strong className="text-muted-foreground block">
              Orden de Carga:
            </strong>{" "}
            {despacho.documento_orden_carga_id || "No generada"}
          </p>
        </div>
      </div>
    </div>
  );
}
