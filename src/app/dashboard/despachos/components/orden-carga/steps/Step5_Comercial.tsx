// src/app/dashboard/despachos/components/orden-carga/steps/Step5_Comercial.tsx
"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Banknote, FileText } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";

interface Props {
  data: any;
  updateField: (field: string, value: any) => void;
  validationErrors: { [key: string]: string };
}

const formatCurrency = (value?: number) => {
  if (typeof value !== "number") return "$ 0";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
};

export function Step5_Comercial({
  data,
  updateField,
  validationErrors,
}: Props) {
  const valorFlete = data.valor_flete || 0;
  const valorAnticipo = data.valor_anticipo || 0;
  const saldoPagar = valorFlete - valorAnticipo;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div
        className={cn(
          "space-y-4 p-4 border rounded-lg",
          validationErrors.valor_flete && "border-destructive",
        )}
      >
        <h4 className="font-semibold flex items-center gap-2 text-primary">
          <Banknote className="h-5 w-5" />
          Condiciones del Flete
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="valor_flete">Valor Total del Flete</Label>
            <Input
              id="valor_flete"
              type="number"
              placeholder="0"
              value={data.valor_flete || ""}
              onChange={(e) =>
                updateField("valor_flete", parseFloat(e.target.value) || 0)
              }
              className={cn(
                validationErrors.valor_flete && "border-destructive",
              )}
            />
            {validationErrors.valor_flete && (
              <p className="text-xs text-destructive">
                {validationErrors.valor_flete}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="valor_anticipo">Anticipo (Opcional)</Label>
            <Input
              id="valor_anticipo"
              type="number"
              placeholder="0"
              value={data.valor_anticipo || ""}
              onChange={(e) =>
                updateField("valor_anticipo", parseFloat(e.target.value) || 0)
              }
            />
          </div>
        </div>
        <div className="mt-4 p-3 bg-slate-100 dark:bg-slate-800 rounded-md flex justify-between items-center">
          <span className="font-semibold">Saldo a Pagar:</span>
          <span className="font-bold text-lg">
            {formatCurrency(saldoPagar)}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-4 border rounded-lg">
        <h4 className="font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Términos y Observaciones
        </h4>
        <div className="space-y-2">
          <Label htmlFor="forma_pago">Forma de Pago del Saldo</Label>
          <Input
            id="forma_pago"
            placeholder="Ej: Transferencia a 30 días, Contra-entrega"
            value={data.forma_pago || ""}
            onChange={(e) => updateField("forma_pago", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="observaciones_comerciales">
            Observaciones Comerciales
          </Label>
          <Textarea
            id="observaciones_comerciales"
            placeholder="Añadir cualquier cláusula, condición o nota relevante para la facturación y el pago."
            value={data.observaciones_comerciales || ""}
            onChange={(e) =>
              updateField("observaciones_comerciales", e.target.value)
            }
            rows={4}
          />
        </div>
      </div>
    </div>
  );
}
