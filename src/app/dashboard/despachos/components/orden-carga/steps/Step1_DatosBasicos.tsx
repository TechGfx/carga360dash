// src/app/dashboard/despachos/components/orden-carga/steps/Step1_DatosBasicos.tsx
"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import React from "react";
import { cn } from "@/lib/utils";

interface Props {
  data: any;
  updateField: (field: string, value: any) => void;
  validationErrors: { [key: string]: string };
}

export function Step1_DatosBasicos({
  data,
  updateField,
  validationErrors,
}: Props) {
  const commonSelectClassName =
    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <div className="space-y-2">
          <Label htmlFor="remitente_nombre">Nombre del Remitente</Label>
          <Input
            id="remitente_nombre"
            placeholder="Ej: Almacenes Éxito S.A."
            value={data.remitente_nombre || ""}
            onChange={(e) => updateField("remitente_nombre", e.target.value)}
            className={cn(
              validationErrors.remitente_nombre && "border-destructive",
            )}
          />
          {validationErrors.remitente_nombre && (
            <p className="text-xs text-destructive">
              {validationErrors.remitente_nombre}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="remitente_identificacion">
            NIT/Cédula del Remitente
          </Label>
          <Input
            id="remitente_identificacion"
            placeholder="Ej: 890900608"
            value={data.remitente_identificacion || ""}
            onChange={(e) =>
              updateField("remitente_identificacion", e.target.value)
            }
            className={cn(
              validationErrors.remitente_identificacion && "border-destructive",
            )}
          />
          {validationErrors.remitente_identificacion && (
            <p className="text-xs text-destructive">
              {validationErrors.remitente_identificacion}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <div className="space-y-2">
          <Label htmlFor="destinatario_nombre">Nombre del Destinatario</Label>
          <Input
            id="destinatario_nombre"
            placeholder="Ej: Centro de Distribución Cúcuta"
            value={data.destinatario_nombre || ""}
            onChange={(e) => updateField("destinatario_nombre", e.target.value)}
            className={cn(
              validationErrors.destinatario_nombre && "border-destructive",
            )}
          />
          {validationErrors.destinatario_nombre && (
            <p className="text-xs text-destructive">
              {validationErrors.destinatario_nombre}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="destinatario_identificacion">
            NIT/Cédula del Destinatario
          </Label>
          <Input
            id="destinatario_identificacion"
            placeholder="Ej: 890900608-1"
            value={data.destinatario_identificacion || ""}
            onChange={(e) =>
              updateField("destinatario_identificacion", e.target.value)
            }
            className={cn(
              validationErrors.destinatario_identificacion &&
                "border-destructive",
            )}
          />
          {validationErrors.destinatario_identificacion && (
            <p className="text-xs text-destructive">
              {validationErrors.destinatario_identificacion}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tipo_operacion">Tipo de Operación</Label>
        <select
          id="tipo_operacion"
          value={data.tipo_operacion || ""}
          onChange={(e) => updateField("tipo_operacion", e.target.value)}
          className={cn(
            commonSelectClassName,
            validationErrors.tipo_operacion && "border-destructive",
          )}
        >
          <option value="" disabled>
            Seleccione el tipo de operación...
          </option>
          <option value="Transporte Nacional">
            Transporte Nacional (Masivo)
          </option>
          <option value="Distribucion Urbana">
            Distribución Urbana (Paqueteo)
          </option>
          <option value="Operacion Especial">
            Operación Especial (Requiere permisos)
          </option>
          <option value="Carga Refrigerada">Carga Refrigerada</option>
        </select>
        {validationErrors.tipo_operacion && (
          <p className="text-xs text-destructive">
            {validationErrors.tipo_operacion}
          </p>
        )}
      </div>
    </div>
  );
}
