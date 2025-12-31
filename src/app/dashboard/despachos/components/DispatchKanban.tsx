"use client";

import React, { useState, useEffect } from "react";
import {
  Loader2,
  Package,
  Truck,
  User,
  XCircle,
  CheckCircle,
  Clock,
  Route as RouteIcon,
} from "lucide-react";
import { listDespachos } from "../../../../lib/services/despachos.service";
import {
  Despacho,
  DespachoEstado,
  DESPACHO_ESTADOS,
} from "../../../../types/despacho";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { useRouter } from "next/navigation";
import { cn } from "../../../../lib/utils";

// Definir el orden y los colores de las columnas
const KANBAN_COLUMNS: { title: DespachoEstado; color: string }[] = [
  { title: "planificado", color: "bg-sky-500" },
  { title: "listo", color: "bg-green-500" },
  { title: "bloqueado", color: "bg-red-500" },
  { title: "en_transito", color: "bg-blue-500" },
  { title: "finalizado", color: "bg-gray-500" },
  { title: "cancelado", color: "bg-slate-700" },
];

// Helper para mostrar solo el nombre de la ciudad sin departamento
const formatCityName = (fullCityName: string) => {
  if (!fullCityName) return "";
  // Si tiene guión, tomar solo la parte antes del guión
  // Ejemplo: "Medellín - Antioquia" -> "Medellín"
  const parts = fullCityName.split(" - ");
  return parts[0].trim();
};

function DispatchCard({ despacho }: { despacho: any }) {
  const router = useRouter();

  const conductorNombre = despacho.conductor?.nombre || "Sin conductor";
  const vehiculoPlaca = despacho.vehiculo?.placa || "Sin vehículo";
  const vehiculoMarca = despacho.vehiculo?.marca || "";
  const rutaInfo = despacho.ruta
    ? `${formatCityName(despacho.ruta.origen)} → ${formatCityName(despacho.ruta.destino)}`
    : "Sin ruta";
  const ordenCarga = despacho.orden_carga?.nombre_documento || "Sin orden";

  return (
    <div className="mb-2">
      {/* Tab con número de orden completo */}
      <div className="bg-muted/60 px-3 py-1 rounded-t-lg border border-b-0 border-border">
        <p className="text-[10px] font-mono text-muted-foreground truncate">
          {ordenCarga}
        </p>
      </div>

      {/* Card principal */}
      <div
        onClick={() => router.push(`/dashboard/despachos/${despacho.id}`)}
        className="bg-card p-3 rounded-b-lg rounded-t-none border border-border hover:border-primary/50 shadow-sm cursor-pointer hover:shadow-md transition-all duration-200 hover:scale-[1.02]"
      >
        <div className="flex justify-end items-start mb-3">
          <Badge variant="outline" className="text-[10px] capitalize">
            {despacho.estado.replace("_", " ")}
          </Badge>
        </div>

        <div className="space-y-2 mb-3">
          <div className="flex items-start gap-2">
            <RouteIcon className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {rutaInfo}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 text-xs pt-2 border-t border-border/50">
          <div className="flex items-center gap-1.5" title={conductorNombre}>
            <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span className="truncate text-muted-foreground">
              {conductorNombre}
            </span>
          </div>
          <div
            className="flex items-center gap-1.5"
            title={`${vehiculoPlaca} ${vehiculoMarca}`}
          >
            <Truck className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span className="truncate text-muted-foreground">
              {vehiculoPlaca}
              {vehiculoMarca && (
                <span className="text-[10px] ml-1">({vehiculoMarca})</span>
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DispatchKanban() {
  const [despachos, setDespachos] = useState<Despacho[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDespachos = async () => {
      setIsLoading(true);
      setError(null);
      try {
        console.log("Fetching despachos...");
        const data = await listDespachos();
        console.log("Despachos fetched:", data);
        setDespachos(data);
      } catch (error) {
        console.error("Error fetching dispatches:", error);
        setError(
          (error as Error).message || "Error desconocido al cargar despachos",
        );
        setDespachos([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDespachos();
  }, []);

  const despachosByStatus = KANBAN_COLUMNS.reduce(
    (acc, col) => {
      acc[col.title] = despachos.filter((d) => d.estado === col.title);
      return acc;
    },
    {} as Record<DespachoEstado, Despacho[]>,
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-96 gap-4">
        <XCircle className="h-12 w-12 text-red-500" />
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground">
            Error al cargar despachos
          </p>
          <p className="text-sm text-muted-foreground mt-2">{error}</p>
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="mt-4"
          >
            Reintentar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {KANBAN_COLUMNS.map(({ title, color }) => (
        <div key={title} className="flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between p-3 rounded-t-lg bg-muted border-b-2 border-border">
            <div className="flex items-center gap-2">
              <span className={cn("w-3 h-3 rounded-full", color)}></span>
              <h3 className="font-semibold text-sm tracking-wide text-foreground capitalize">
                {title.replace("_", " ")}
              </h3>
            </div>
            <span className="text-sm font-bold text-muted-foreground bg-background px-2 py-0.5 rounded-full">
              {despachosByStatus[title].length}
            </span>
          </div>
          <div className="bg-muted/30 p-2 rounded-b-lg flex-1 overflow-y-auto">
            {despachosByStatus[title].length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-xs text-muted-foreground py-10">
                <div className="text-2xl mb-2">📦</div>
                <p>No hay despachos</p>
              </div>
            ) : (
              despachosByStatus[title].map((despacho) => (
                <DispatchCard key={despacho.id} despacho={despacho} />
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
