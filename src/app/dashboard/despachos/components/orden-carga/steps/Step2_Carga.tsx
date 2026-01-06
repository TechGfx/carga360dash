// src/app/dashboard/despachos/components/orden-carga/steps/Step2_Carga.tsx
"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Package, ShieldAlert } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";

interface Props {
  data: any;
  updateField: (field: string, value: any) => void;
  validationErrors: { [key: string]: string };
}

export function Step2_Carga({ data, updateField, validationErrors }: Props) {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="space-y-2">
        <Label htmlFor="descripcion_detallada">
          Descripción Detallada de la Mercancía
        </Label>
        <Textarea
          id="descripcion_detallada"
          placeholder="Ej: 3 pallets de repuestos para maquinaria, 50 cajas de insumos de oficina..."
          value={data.descripcion_detallada || ""}
          onChange={(e) => updateField("descripcion_detallada", e.target.value)}
          rows={4}
          className={cn(
            validationErrors.descripcion_detallada && "border-destructive",
          )}
        />
        {validationErrors.descripcion_detallada ? (
          <p className="text-xs text-destructive">
            {validationErrors.descripcion_detallada}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            Sea lo más específico posible. Este campo es obligatorio para el
            manifiesto.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-2">
        <div className="space-y-2">
          <Label htmlFor="peso_kg">Peso Total (kg)</Label>
          <Input
            id="peso_kg"
            type="number"
            placeholder="0"
            value={data.peso_kg || ""}
            onChange={(e) =>
              updateField("peso_kg", parseFloat(e.target.value) || 0)
            }
            className={cn(validationErrors.peso_kg && "border-destructive")}
          />
          {validationErrors.peso_kg && (
            <p className="text-xs text-destructive">
              {validationErrors.peso_kg}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="volumen_m3">Volumen (m³)</Label>
          <Input
            id="volumen_m3"
            type="number"
            placeholder="0"
            value={data.volumen_m3 || ""}
            onChange={(e) =>
              updateField("volumen_m3", parseFloat(e.target.value) || 0)
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="unidades">Número de Unidades</Label>
          <Input
            id="unidades"
            type="number"
            placeholder="0"
            value={data.unidades || ""}
            onChange={(e) =>
              updateField("unidades", parseInt(e.target.value) || 0)
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tipo_mercancia">Tipo de Mercancía</Label>
        <Input
          id="tipo_mercancia"
          placeholder="Ej: Carga General, Refrigerada, Peligrosa"
          value={data.tipo_mercancia || ""}
          onChange={(e) => updateField("tipo_mercancia", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="observaciones_manipulacion">
          Observaciones de Manipulación
        </Label>
        <Input
          id="observaciones_manipulacion"
          placeholder="Ej: Frágil, Mantener en posición vertical, No apilar más de 3 cajas"
          value={data.observaciones_manipulacion || ""}
          onChange={(e) =>
            updateField("observaciones_manipulacion", e.target.value)
          }
        />
      </div>

      <div className="flex items-center space-x-2 rounded-md border p-4">
        <Checkbox
          id="mercancia_peligrosa"
          checked={data.mercancia_peligrosa || false}
          onCheckedChange={(checked) =>
            updateField("mercancia_peligrosa", checked)
          }
        />
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="mercancia_peligrosa"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
          >
            <ShieldAlert className="h-4 w-4 text-destructive" />
            ¿Es mercancía peligrosa?
          </label>
          <p className="text-xs text-muted-foreground">
            Marque esta casilla si la carga requiere manejo especial según la
            normativa.
          </p>
        </div>
      </div>
    </div>
  );
}
