
import React from 'react';
import { Manifest } from '../../types/manifest';
import { LogoFull } from '../ui/logo';
import { QrCode } from 'lucide-react';

interface PrintManifestProps {
  data: Manifest | null;
}

export function PrintManifest({ data }: PrintManifestProps) {
  if (!data) return null;

  return (
    <div className="hidden print:block fixed inset-0 bg-white z-[9999] p-8 text-black overflow-hidden left-0 top-0 w-screen h-screen">
        {/* Print Container - A4ish */}
        <div className="max-w-[210mm] mx-auto border-2 border-black h-full flex flex-col text-[10px] leading-tight font-sans bg-white">
            
            {/* Header */}
            <div className="border-b-2 border-black flex">
                <div className="w-1/4 p-4 flex items-center justify-center border-r border-black">
                     <LogoFull className="scale-75 origin-center" />
                </div>
                <div className="w-2/4 p-2 text-center border-r border-black flex flex-col justify-center">
                    <h1 className="font-bold text-lg uppercase">Manifiesto Electrónico de Carga</h1>
                    <p>Resolución 001234 del Ministerio de Transporte</p>
                    <p className="font-bold mt-1">EMPRESA DE TRANSPORTE CARGA360 S.A.S.</p>
                    <p>NIT: 900.123.456-7</p>
                </div>
                <div className="w-1/4 p-2 flex flex-col justify-center gap-1 bg-gray-50">
                    <div className="flex justify-between font-bold border-b border-gray-300 pb-1">
                        <span>MANIFIESTO:</span>
                        <span>{data.numero_manifiesto}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-300 pb-1">
                        <span>RNDC:</span>
                        <span className="font-mono font-bold">{data.rndc_numero_autorizacion || "PENDIENTE"}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>FECHA:</span>
                        <span>{data.fecha_emision}</span>
                    </div>
                </div>
            </div>

            {/* Trip Info */}
            <div className="border-b border-black grid grid-cols-4">
                 <div className="p-2 border-r border-black">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Origen</span>
                    <span className="text-sm font-semibold">{data.ruta_nombre?.split('-')[0] || "N/A"}</span>
                 </div>
                 <div className="p-2 border-r border-black">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Destino</span>
                    <span className="text-sm font-semibold">{data.ruta_nombre?.split('-')[1] || "N/A"}</span>
                 </div>
                 <div className="p-2 border-r border-black">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Naturaleza</span>
                    <span className="uppercase">{data.naturaleza_carga}</span>
                 </div>
                 <div className="p-2">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Operación</span>
                    <span className="uppercase">{data.tipo_operacion}</span>
                 </div>
            </div>

            {/* Actors */}
            <div className="border-b border-black grid grid-cols-2">
                <div className="p-2 border-r border-black">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Remitente</span>
                    <p className="uppercase font-medium">{data.remitente}</p>
                    <p className="text-[9px]">Dirección: Zona Industrial Bodega 4</p>
                </div>
                <div className="p-2">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Destinatario</span>
                    <p className="uppercase font-medium">{data.destinatario}</p>
                    <p className="text-[9px]">Dirección: Parque Logístico Km 5</p>
                </div>
            </div>

            {/* Driver & Vehicle */}
            <div className="border-b border-black bg-gray-100 p-1 font-bold text-center uppercase tracking-wider text-[9px]">
                Información del Vehículo y Conductor
            </div>
            <div className="border-b border-black grid grid-cols-3">
                 <div className="p-2 border-r border-black">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Conductor</span>
                    <p className="font-bold text-sm">{data.conductor_nombre}</p>
                    <p>CC: {data.conductor_cedula}</p>
                 </div>
                 <div className="p-2 border-r border-black">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Vehículo (Placa)</span>
                    <p className="font-bold text-sm">{data.vehiculo_placa}</p>
                    {data.vehiculo_remolque && <p>Remolque: {data.vehiculo_remolque}</p>}
                 </div>
                 <div className="p-2">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Configuración</span>
                    <p>C3S3 (Tractomula 3 Ejes)</p>
                    <p>SOAT: VIGENTE</p>
                 </div>
            </div>

            {/* Cargo Details */}
            <div className="flex-1 p-4 border-b border-black">
                <span className="block font-bold text-[8px] uppercase text-gray-500 mb-2">Descripción de la Mercancía</span>
                <div className="border border-gray-300 rounded p-2 min-h-[100px]">
                    <p className="uppercase">{data.descripcion_carga}</p>
                    <p className="mt-2 text-gray-500 italic">"Se transporta mercancía bajo responsabilidad del propietario según guia de remisión adjunta."</p>
                </div>
            </div>

            {/* Financials */}
            <div className="border-b border-black grid grid-cols-3">
                 <div className="p-2 border-r border-black bg-gray-50">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Valor Flete</span>
                    <span className="text-lg font-bold font-mono block text-right">
                        ${new Intl.NumberFormat('es-CO').format(data.valor_flete)}
                    </span>
                 </div>
                 <div className="p-2 border-r border-black bg-gray-50">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Anticipo</span>
                    <span className="text-lg font-bold font-mono block text-right">
                        ${new Intl.NumberFormat('es-CO').format(data.valor_anticipo)}
                    </span>
                 </div>
                 <div className="p-2 bg-gray-100">
                    <span className="block font-bold text-[8px] uppercase text-gray-500">Saldo a Pagar</span>
                    <span className="text-lg font-bold font-mono block text-right text-black">
                        ${new Intl.NumberFormat('es-CO').format(data.valor_neto_pagar)}
                    </span>
                 </div>
            </div>

            {/* Signatures & QR */}
            <div className="grid grid-cols-3 h-32">
                <div className="border-r border-black p-4 flex flex-col justify-end items-center">
                    <div className="border-t border-black w-3/4 mb-1"></div>
                    <span className="text-[8px] uppercase">Firma Empresa Transporte</span>
                </div>
                <div className="border-r border-black p-4 flex flex-col justify-end items-center">
                    <div className="border-t border-black w-3/4 mb-1"></div>
                    <span className="text-[8px] uppercase">Firma Conductor</span>
                    <span className="text-[7px] text-gray-500">Acepto condiciones de transporte</span>
                </div>
                <div className="p-2 flex flex-col items-center justify-center">
                    <div className="h-20 w-20 bg-white border-2 border-black flex items-center justify-center">
                        <QrCode className="h-16 w-16" />
                    </div>
                    <span className="text-[7px] mt-1 text-center font-mono">
                        Validación RNDC<br/>
                        {data.id.split('-')[0]}
                    </span>
                </div>
            </div>
            
            {/* Footer */}
            <div className="bg-black text-white p-1 text-center text-[8px]">
                Documento generado por Carga360 Platform - Copia válida para tránsito nacional según decreto 123/2023.
            </div>
        </div>
    </div>
  );
}
