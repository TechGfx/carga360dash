"use client";

import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

// Este tipo se expandirá a medida que se construya el wizard
// para incluir los objetos completos de cliente.
type ResumenData = {
  numero_orden?: string;
  estado?: string;
  remitente_nombre?: string;
  destinatario_nombre?: string;
  valor_flete?: number;
};

interface Props {
  data: ResumenData;
}

const formatCurrency = (value?: number) => {
  if (typeof value !== 'number') return "$ 0";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
};

export function ResumenOrdenCarga({ data }: Props) {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 h-full p-6 border-l border-border/40">
      <h3 className="text-xl font-bold tracking-tight text-foreground">
        Resumen de la Orden
      </h3>
      <p className="text-sm text-muted-foreground mt-1">
        Datos clave del despacho en tiempo real.
      </p>

      <Separator className="my-6" />

      <ScrollArea className="h-[calc(100%-150px)]">
        <div className="space-y-6 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Estado</span>
            {data.estado ? (
              <Badge
                variant={data.estado === 'Borrador' ? 'outline' : 'default'}
                className={data.estado === 'Confirmada' ? 'bg-blue-600' : ''}
              >
                {data.estado}
              </Badge>
            ) : <span className="text-muted-foreground/50">N/A</span>}
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Nº Orden</span>
            <span className="font-semibold text-foreground">{data.numero_orden || "---"}</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Remitente</span>
            <span className="font-semibold text-right text-foreground">{data.remitente_nombre || "---"}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Destinatario</span>
            <span className="font-semibold text-right text-foreground">{data.destinatario_nombre || "---"}</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Valor Flete</span>
            <span className="font-bold text-lg text-primary">{formatCurrency(data.valor_flete)}</span>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
