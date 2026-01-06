// src/app/dashboard/despachos/components/orden-carga/steps/Step3_Operacion.tsx
"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CitySelect } from "@/components/ui/city-select";
import { DateTimePicker } from "@/components/ui/datetime-picker";
import { Route } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";

interface Props {
  data: any;
  updateField: (field: string, value: any) => void;
  validationErrors: { [key: string]: string };
}

export function Step3_Operacion({
  data,
  updateField,
  validationErrors,
}: Props) {
  const handleJsonFieldChange = (
    group: "origen" | "destino",
    field: string,
    value: string,
  ) => {
    updateField(group, {
      ...data[group],
      [field]: value,
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div
        className={cn(
          "space-y-4 p-4 border rounded-lg",
          validationErrors.origen && "border-destructive",
        )}
      >
        <h4 className="font-semibold flex items-center gap-2 text-primary">
          <Route className="h-5 w-5" />
          Punto de Origen
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="origen_ciudad">Ciudad / Municipio</Label>
            <CitySelect
              value={data.origen?.ciudad || ""}
              onChange={(value) =>
                handleJsonFieldChange("origen", "ciudad", value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="origen_direccion">Dirección de Cargue</Label>
            <Input
              id="origen_direccion"
              placeholder="Ej: Cra 1a # 2-3, Bodega 4"
              value={data.origen?.direccion || ""}
              onChange={(e) =>
                handleJsonFieldChange("origen", "direccion", e.target.value)
              }
            />
          </div>
        </div>
        {validationErrors.origen && (
          <p className="text-xs text-destructive mt-2">
            {validationErrors.origen}
          </p>
        )}
      </div>

      <div
        className={cn(
          "space-y-4 p-4 border rounded-lg",
          validationErrors.destino && "border-destructive",
        )}
      >
        <h4 className="font-semibold flex items-center gap-2 text-primary">
          <Route className="h-5 w-5" />
          Punto de Destino
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="destino_ciudad">Ciudad / Municipio</Label>
            <CitySelect
              value={data.destino?.ciudad || ""}
              onChange={(value) =>
                handleJsonFieldChange("destino", "ciudad", value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="destino_direccion">Dirección de Entrega</Label>
            <Input
              id="destino_direccion"
              placeholder="Ej: Calle 10 # 43a-21, Local 101"
              value={data.destino?.direccion || ""}
              onChange={(e) =>
                handleJsonFieldChange("destino", "direccion", e.target.value)
              }
            />
          </div>
        </div>
        {validationErrors.destino && (
          <p className="text-xs text-destructive mt-2">
            {validationErrors.destino}
          </p>
        )}
      </div>

      <div className="space-y-4 p-4 border rounded-lg">
        <h4 className="font-semibold text-foreground">Tiempos Pactados</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="ventana_cargue_inicio">
              Inicio Ventana de Cargue
            </Label>
            <DateTimePicker
              value={data.ventana_cargue_inicio}
              onChange={(value) => updateField("ventana_cargue_inicio", value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ventana_cargue_fin">Fin Ventana de Cargue</Label>
            <DateTimePicker
              value={data.ventana_cargue_fin}
              onChange={(value) => updateField("ventana_cargue_fin", value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ventana_entrega_inicio">
              Inicio Ventana de Entrega
            </Label>
            <DateTimePicker
              value={data.ventana_entrega_inicio}
              onChange={(value) => updateField("ventana_entrega_inicio", value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ventana_entrega_fin">Fin Ventana de Entrega</Label>
            <DateTimePicker
              value={data.ventana_entrega_fin}
              onChange={(value) => updateField("ventana_entrega_fin", value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
