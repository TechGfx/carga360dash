"use client";

import React, { useState, useEffect } from "react";
import { 
  Plus, Loader2, Printer, ShieldCheck, Truck
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge";
import { getManifests, transmitToRNDC } from "../../../lib/services/manifests"; 
import { Manifest } from "../../../types/manifest";
import { PrintManifest } from "../../../components/reports/PrintManifest";

export default function ManifestsPage() {
  const [manifests, setManifests] = useState<Manifest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isTransmitting, setIsTransmitting] = useState<string | null>(null);
  const [printingManifest, setPrintingManifest] = useState<Manifest | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const data = await getManifests();
      setManifests(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleTransmit = async (m: Manifest) => {
      setIsTransmitting(m.id);
      try {
          await transmitToRNDC(m.id);
          await fetchData();
      } catch (e) {
          alert("Error transmitiendo a RNDC");
      } finally {
          setIsTransmitting(null);
      }
  };

  const handlePrint = (m: Manifest) => {
      setPrintingManifest(m);
      setTimeout(() => {
          window.print();
          setPrintingManifest(null); // Close after print dialog
      }, 500);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Manifiestos de Carga</h2>
                <p className="text-muted-foreground mt-1">Control de despachos y cumplimiento RNDC.</p>
            </div>
            <div className="flex gap-2">
                <Button className="gap-2"><Plus className="h-4 w-4"/> Despachar Carga</Button>
            </div>
        </div>

        <div className="rounded-md border bg-card shadow-sm">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>No. Manifiesto</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Ruta</TableHead>
                        <TableHead>Conductor / Vehículo</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>RNDC</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? <TableRow><TableCell colSpan={7} className="h-24 text-center"><Loader2 className="animate-spin mx-auto"/></TableCell></TableRow> : 
                    manifests.map(m => (
                        <TableRow key={m.id}>
                            <TableCell className="font-bold">{m.numero_manifiesto}</TableCell>
                            <TableCell className="text-xs">{m.fecha_emision.split('T')[0]}</TableCell>
                            <TableCell>
                                <div className="text-sm font-medium">{m.ruta_nombre?.split('-')[0]}</div>
                                <div className="text-xs text-muted-foreground">→ {m.ruta_nombre?.split('-')[1]}</div>
                            </TableCell>
                            <TableCell>
                                <div className="text-sm">{m.conductor_nombre}</div>
                                <div className="text-xs text-muted-foreground flex gap-1 items-center"><Truck className="h-3 w-3"/> {m.vehiculo_placa}</div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={
                                    m.estado === 'cumplido' ? 'success' :
                                    m.estado === 'en_transito' ? 'info' :
                                    m.estado === 'emitido' ? 'default' :
                                    m.estado === 'anulado' ? 'destructive' : 'neutral'
                                } className={m.estado === 'borrador' ? 'bg-muted text-muted-foreground hover:bg-muted/80' : ''}>
                                    {m.estado.replace('_', ' ').toUpperCase()}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                {m.rndc_estado === 'autorizado' ? (
                                    <div className="flex flex-col gap-1">
                                        <Badge variant="success" className="text-[9px] h-5 w-fit border-green-200 text-green-700 bg-green-50 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800">
                                            <ShieldCheck className="h-3 w-3 mr-1" /> AUTORIZADO
                                        </Badge>
                                        <span className="text-[9px] font-mono text-muted-foreground">{m.rndc_numero_autorizacion}</span>
                                    </div>
                                ) : (
                                    <Button 
                                        variant="outline" size="sm" 
                                        className="h-6 text-[10px] border-orange-200 text-orange-700 bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/20 dark:text-orange-300 dark:border-orange-800 dark:hover:bg-orange-900/30"
                                        onClick={() => handleTransmit(m)}
                                        disabled={!!isTransmitting}
                                    >
                                        {isTransmitting === m.id ? <Loader2 className="h-3 w-3 animate-spin" /> : "Transmitir RNDC"}
                                    </Button>
                                )}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" onClick={() => handlePrint(m)}><Printer className="h-4 w-4 text-muted-foreground"/></Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
        
        {/* Hidden Print Component */}
        {printingManifest && <PrintManifest data={printingManifest} />}
    </div>
  );
}