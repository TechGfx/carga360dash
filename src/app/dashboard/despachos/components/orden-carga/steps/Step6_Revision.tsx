// src/app/dashboard/despachos/components/orden-carga/steps/Step6_Revision.tsx
"use client";

import React from 'react';
import { AlertTriangle, BadgeCheck } from "lucide-react";

const SummaryItem = ({ label, value }) => (
    <div className="flex justify-between py-2 border-b border-border/50">
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="font-semibold text-right">{value || '---'}</dd>
    </div>
);

export function Step6_Revision({ data, validationErrors }) {
    const hasErrors = Object.keys(validationErrors).length > 0;

    const formatCurrency = (value?: number) => {
        if (typeof value !== 'number') return "$ 0";
        return new Intl.NumberFormat("es-CO", {
            style: "currency",
            currency: "COP",
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            <div>
                <h3 className="text-xl font-bold">Revisión Final</h3>
                <p className="text-muted-foreground">Verifica que toda la información sea correcta antes de confirmar.</p>
            </div>

            {hasErrors ? (
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <h4 className="font-bold text-destructive flex items-center gap-2"><AlertTriangle size={16} /> Faltan campos obligatorios</h4>
                    <ul className="list-disc list-inside mt-2 pl-2 text-sm text-destructive/90 space-y-1">
                        {Object.entries(validationErrors).map(([key, value]) => (
                            <li key={key}>{value}</li>
                        ))}
                    </ul>
                </div>
            ) : (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <h4 className="font-bold text-green-600 flex items-center gap-2"><BadgeCheck size={16} /> ¡Todo en orden!</h4>
                    <p className="text-sm text-green-700/90 mt-1">
                        La orden de carga está completa y lista para ser confirmada.
                    </p>
                </div>
            )}

            <dl className="space-y-2 text-sm">
                <SummaryItem label="Remitente" value={data.remitente_nombre} />
                <SummaryItem label="Destinatario" value={data.destinatario_nombre} />
                <SummaryItem label="Origen" value={data.origen?.ciudad} />
                <SummaryItem label="Destino" value={data.destino?.ciudad} />
                <SummaryItem label="Descripción Carga" value={data.descripcion_detallada} />
                <SummaryItem label="Valor Flete" value={formatCurrency(data.valor_flete)} />
            </dl>

            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <h4 className="font-bold text-amber-700 dark:text-amber-300">Advertencia Legal</h4>
                <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">
                  Una vez confirmada, la orden no podrá ser editada. La generación del manifiesto y remesa será el siguiente paso. <strong>Esta Orden de Carga no reemplaza el Manifiesto de Carga.</strong>
                </p>
            </div>
        </div>
    );
};
