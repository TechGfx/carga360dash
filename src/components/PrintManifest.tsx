"use client";

import React from "react";
import { Manifest } from "@/types/manifest";
import { LogoFull } from "@/components/ui/logo";
import QRCode from "react-qr-code";

// Helper para formatear moneda
const formatCurrency = (value: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(value);

// Componente para una celda de datos, para evitar repetición
const InfoCell = ({
  label,
  value,
  className = "",
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
}) => (
  <div className={`px-2 py-1 ${className}`}>
    <p className="text-[8px] font-bold uppercase text-gray-500">{label}</p>
    <p className="text-sm font-semibold">{value || "N/A"}</p>
  </div>
);

export function PrintManifest({ data }: { data: Manifest }) {
  const fleteNeto = data.valor_flete - data.valor_anticipo;
  const qrUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/tracking?id=${data.id}`
      : `/tracking?id=${data.id}`;

  return (
    <div
      className="w-[210mm] min-h-[296mm] bg-white text-black font-sans p-8"
      style={{ pageBreakAfter: "always" }}
    >
      <div className="flex flex-col h-full">
        {/* 1. Encabezado Profesional */}
        <header
          className="grid grid-cols-12 gap-4 pb-2 border-b-2 border-black"
          style={{ pageBreakInside: "avoid" }}
        >
          <div className="col-span-3 flex items-center justify-center">
            <LogoFull className="h-16 w-auto" />
          </div>
          <div className="col-span-6 text-center flex flex-col justify-center">
            <h1 className="font-bold text-lg uppercase">
              Manifiesto Electrónico de Carga
            </h1>
            <p className="text-xs">
              Resolución 001234 del Ministerio de Transporte
            </p>
            <p className="font-bold text-sm mt-1">
              EMPRESA DE TRANSPORTE CARGA360 S.A.S.
            </p>
            <p className="text-xs">NIT: 900.123.456-7</p>
          </div>
          <div className="col-span-3 text-xs space-y-1 p-2 bg-gray-50 border rounded-md">
            <div className="flex justify-between">
              <span className="font-bold">MANIFIESTO:</span>
              <span>{data.numero_manifiesto}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold">RNDC:</span>
              <span className="font-mono">
                {data.rndc_numero_autorizacion || "PENDIENTE"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold">FECHA:</span>
              <span>{data.fecha_emision}</span>
            </div>
          </div>
        </header>

        {/* 2. Secciones de Datos */}
        <section
          className="grid grid-cols-4 border-b border-black"
          style={{ pageBreakInside: "avoid" }}
        >
          <InfoCell
            label="Origen"
            value={data.ruta_nombre?.split("-")[0]}
            className="border-r border-black"
          />
          <InfoCell
            label="Destino"
            value={data.ruta_nombre?.split("-")[1]}
            className="border-r border-black"
          />
          <InfoCell
            label="Naturaleza"
            value={data.naturaleza_carga}
            className="border-r border-black"
          />
          <InfoCell label="Operación" value={data.tipo_operacion} />
        </section>

        <section
          className="grid grid-cols-2 border-b border-black"
          style={{ pageBreakInside: "avoid" }}
        >
          <InfoCell
            label="Remitente"
            value={
              <div className="flex flex-col gap-0.5">
                <span>{data.remitente}</span>
                <span className="text-xs font-normal text-gray-600">
                  Dirección: Zona Industrial Bodega 4
                </span>
              </div>
            }
            className="border-r border-black"
          />

          <InfoCell
            label="Destinatario"
            value={
              <div className="flex flex-col gap-0.5">
                <span>{data.destinatario}</span>
                <span className="text-xs font-normal text-gray-600">
                  Dirección: Parque Logístico Km 5
                </span>
              </div>
            }
          />
        </section>

        <section style={{ pageBreakInside: "avoid" }}>
          <div className="text-center font-bold p-1 bg-gray-100 border-b border-black text-xs">
            INFORMACIÓN DEL VEHÍCULO Y CONDUCTOR
          </div>

          <div className="grid grid-cols-3 border-b border-black">
            <InfoCell
              label="Conductor"
              value={
                <div className="flex flex-col gap-0.5">
                  <span>{data.conductor_nombre}</span>
                  <span className="text-xs font-normal text-gray-600">
                    CC: {data.conductor_cedula}
                  </span>
                </div>
              }
              className="border-r border-black"
            />

            <InfoCell
              label="Vehículo (Placa)"
              value={
                <div className="flex flex-col gap-0.5">
                  <span>{data.vehiculo_placa}</span>
                  {data.vehiculo_remolque && (
                    <span className="text-xs font-normal text-gray-600">
                      Remolque: {data.vehiculo_remolque}
                    </span>
                  )}
                </div>
              }
              className="border-r border-black"
            />

            <InfoCell
              label="Configuración"
              value={
                <div className="flex flex-col gap-0.5">
                  <span>C3S3 (Tractomula 3 Ejes)</span>
                  <span className="text-xs font-normal text-gray-600">
                    SOAT: VIGENTE
                  </span>
                </div>
              }
            />
          </div>
        </section>

        {/* 3. Tabla de Carga */}
        <section className="flex-grow py-4 border-b border-black">
          <p className="font-bold text-xs uppercase mb-2">
            Descripción de la Mercancía
          </p>
          <div className="border p-2 rounded-md min-h-[80mm]">
            <p className="uppercase">{data.descripcion_carga}</p>
            <p className="text-gray-500 italic mt-4 text-[9px]">
              "Se transporta mercancía bajo responsabilidad del propietario
              según guía de remisión adjunta."
            </p>
          </div>
        </section>

        {/* 4. Totales Financieros */}
        <section
          className="border-b-2 border-black grid grid-cols-3"
          style={{ pageBreakInside: "avoid" }}
        >
          <div className="p-2 text-right bg-gray-50 border-r border-black">
            <p className="font-bold text-[9px] uppercase">Valor Flete</p>
            <p className="font-mono font-bold text-base">
              {formatCurrency(data.valor_flete)}
            </p>
          </div>
          <div className="p-2 text-right bg-gray-50 border-r border-black">
            <p className="font-bold text-[9px] uppercase">Anticipo</p>
            <p className="font-mono font-bold text-base">
              {formatCurrency(data.valor_anticipo)}
            </p>
          </div>
          <div className="p-2 text-right bg-gray-200">
            <p className="font-bold text-[9px] uppercase">Flete Neto</p>
            <p className="font-mono font-bold text-base">
              {formatCurrency(fleteNeto)}
            </p>
          </div>
        </section>

        {/* 5. Firmas y QR */}
        <footer
          className="mt-auto pt-4 grid grid-cols-3 gap-4 text-center"
          style={{ pageBreakInside: "avoid" }}
        >
          <div className="pt-16 border-t border-black text-[9px]">
            Firma Empresa Transporte
          </div>
          <div className="pt-16 border-t border-black text-[9px]">
            Firma Conductor
          </div>
          <div className="flex flex-col items-center justify-end">
            <div className="h-20 w-20">
              <QRCode
                value={qrUrl}
                size={80}
                level="Q"
                viewBox="0 0 256 256"
                className="w-full h-auto"
              />
            </div>
            <p className="font-mono text-[8px] mt-1">
              ID: {data.id.slice(0, 8)}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
