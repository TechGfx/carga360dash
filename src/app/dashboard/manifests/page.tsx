"use client";

import React, { useState, useEffect } from "react";
<<<<<<< HEAD
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Plus,
  Loader2,
  Printer,
  ShieldCheck,
  Truck,
  FileText,
  User,
  MapPin,
  DollarSign,
  Calculator,
  AlertCircle,
  Info,
  ChevronRight,
  X,
  CheckCircle2,
  Users,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "../../../components/ui/dialog";

// Services
import {
  getManifests,
  createManifest,
  transmitToRNDC,
} from "../../../lib/services/manifests";
import { getDrivers } from "../../../lib/services/drivers";
import { getVehicles } from "../../../lib/services/vehicles";
import { getRoutes } from "../../../lib/services/routes";

// Types
import { Manifest, ManifestFormData } from "../../../types/manifest";
import { Driver } from "../../../types/driver";
import { Vehicle } from "../../../types/vehicle";
import { Route } from "../../../types/route";
import { PrintManifest } from "../../../components/PrintManifest";

import { createClient } from "@/lib/supabase";

// --- SCHEMA DE VALIDACIÓN ---
const manifestSchema = z.object({
  fecha_emision: z.string().min(1, "Fecha requerida"),
  conductor_id: z.string().min(1, "Seleccione conductor"),
  conductor_dos_id: z.string().optional(),
  vehiculo_id: z.string().min(1, "Seleccione vehículo"),
  ruta_id: z.string().min(1, "Seleccione ruta"),
  titular_nombre: z.string().min(3, "Requerido"),
  titular_cedula: z.string().min(5, "Requerido"),
  tipo_operacion: z.enum(["general", "importacion", "exportacion", "urbano"]),
  naturaleza_carga: z.enum([
    "normal",
    "peligrosa",
    "refrigerada",
    "extradimensionada",
    "ganado",
  ]),
  descripcion_carga: z.string().min(5, "Descripción requerida"),
  remitente: z.string().min(3, "Remitente requerido"),
  destinatario: z.string().min(3, "Destinatario requerido"),
  valor_flete: z.number().min(0, "Flete inválido"),
  valor_anticipo: z.number().min(0, "Anticipo inválido"),
  retencion_fuente: z.number().min(0),
  retencion_ica: z.number().min(0),
  valor_neto_pagar: z.number().min(0),
  fecha_pago_saldo: z.string().min(1, "Fecha requerida"),
  lugar_pago_saldo: z.string().min(1, "Lugar requerido"),
  responsable_cargue: z.enum(["E", "R", "D"]),
  responsable_descargue: z.enum(["E", "R", "D"]),
  estado: z
    .enum(["borrador", "emitido", "en_transito", "cumplido", "anulado"])
    .default("borrador"),
});

export default function ManifestsPage() {
  const [manifests, setManifests] = useState<Manifest[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isTransmitting, setIsTransmitting] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ManifestFormData>({
    resolver: zodResolver(manifestSchema) as any,
    defaultValues: {
      fecha_emision: new Date().toISOString().split("T")[0],
      tipo_operacion: "general",
      naturaleza_carga: "normal",
      responsable_cargue: "E",
      responsable_descargue: "E",
      valor_flete: 0,
      valor_anticipo: 0,
      retencion_fuente: 0,
      retencion_ica: 0,
      valor_neto_pagar: 0,
      estado: "borrador",
      conductor_dos_id: "",
    } as any,
  });

  const flete = watch("valor_flete");
  const anticipo = watch("valor_anticipo");
  const reteFuente = watch("retencion_fuente");
  const reteIca = watch("retencion_ica");
  const selectedConductorPrincipal = watch("conductor_id");

  useEffect(() => {
    const neto =
      (flete || 0) - (anticipo || 0) - (reteFuente || 0) - (reteIca || 0);
    setValue("valor_neto_pagar", Math.max(0, neto));
  }, [flete, anticipo, reteFuente, reteIca, setValue]);
=======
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177

  const fetchData = async () => {
    setIsLoading(true);
    try {
<<<<<<< HEAD
      const [mData, dData, vData, rData] = await Promise.all([
        getManifests(),
        getDrivers().catch(() => []),
        getVehicles().catch(() => []),
        getRoutes().catch(() => []),
      ]);
      setManifests(mData);
      setDrivers(dData);
      setVehicles(vData);
      setRoutes(rData);
=======
      const data = await getManifests();
      setManifests(data);
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

<<<<<<< HEAD
  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = () => {
    setSaveError(null);
    reset({
      fecha_emision: new Date().toISOString().split("T")[0],
      tipo_operacion: "general",
      naturaleza_carga: "normal",
      responsable_cargue: "E",
      responsable_descargue: "E",
      valor_flete: 0,
      valor_anticipo: 0,
      retencion_fuente: 0,
      retencion_ica: 0,
      valor_neto_pagar: 0,
      estado: "borrador",
      conductor_dos_id: "",
    } as any);
    setIsModalOpen(true);
  };

  const onSubmit = async (data: ManifestFormData) => {
    setIsSaving(true);
    setSaveError(null);
    try {
      await createManifest(data);
      await fetchData();
      setIsModalOpen(false);
    } catch (e: any) {
      setSaveError(e.message || "Ocurrió un error al despachar la carga.");
    } finally {
      setIsSaving(false);
    }
  };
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

  const handlePrint = (id: string) => {
    window.open(`/print/manifests/${id}/pdf`, "_blank");
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(val);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Manifiestos de Carga
          </h2>
          <p className="text-muted-foreground mt-1">
            Control de despachos electrónicos RNDC.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handleOpenModal}
            className="gap-2 shadow-lg shadow-primary/20"
          >
            <Plus className="h-4 w-4" /> Despachar Carga
          </Button>
        </div>
      </div>

      <div className="rounded-md border bg-card shadow-sm overflow-hidden">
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
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center">
                  <Loader2 className="animate-spin mx-auto text-primary" />
                </TableCell>
              </TableRow>
            ) : manifests.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-muted-foreground"
                >
                  No hay manifiestos registrados.
                </TableCell>
              </TableRow>
            ) : (
              manifests.map((m) => (
                <TableRow
                  key={m.id}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <TableCell className="font-bold text-blue-700 dark:text-blue-650">
                    {m.numero_manifiesto}
                  </TableCell>
                  <TableCell className="text-xs">{m.fecha_emision}</TableCell>
                  <TableCell>
                    <div className="text-sm font-medium">
                      {m.ruta?.origen.split("-")[0] || "Urbano"}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      ↓ {m.ruta?.destino?.split("-")[0] || "Local"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-medium">
                      {m.conductor_nombre}
                    </div>
                    <div className="text-xs text-muted-foreground flex gap-1 items-center">
                      <Truck className="h-3 w-3" /> {m.vehiculo_placa}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        m.estado === "cumplido"
                          ? "success"
                          : m.estado === "en_transito"
                            ? "info"
                            : m.estado === "emitido"
                              ? "default"
                              : m.estado === "anulado"
                                ? "destructive"
                                : "neutral"
                      }
                    >
                      {m.estado.replace("_", " ").toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {m.rndc_estado === "autorizado" ? (
                      <div className="flex flex-col gap-1">
                        <Badge
                          variant="success"
                          className="text-[9px] h-5 w-fit border-green-200 text-green-700 bg-green-50 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
                        >
                          <ShieldCheck className="h-3 w-3 mr-1" /> AUTORIZADO
                        </Badge>
                        <span className="text-[9px] font-mono text-muted-foreground">
                          {m.rndc_numero_autorizacion}
                        </span>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-6 text-[10px] border-orange-200 text-orange-700 bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/20 dark:text-orange-300"
                        onClick={() => handleTransmit(m)}
                        disabled={!!isTransmitting}
                      >
                        {isTransmitting === m.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          "Transmitir RNDC"
                        )}
                      </Button>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          window.open(
                            `/print/manifests/${m.id}/pdf`,
                            "_blank",
                            "noopener,noreferrer",
                          )
                        }
                        title="Imprimir Manifiesto"
                      >
                        <Printer className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* --- MODAL DE DESPACHO AMPLIADO (7XL para máxima visibilidad horizontal) --- */}
      <Dialog
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        className="max-w-7xl max-h-[90vh] p-0 overflow-hidden flex flex-col"
        wrapperClassName="lg:pl-64"
      >
        <div className="flex flex-col h-full bg-background">
          <div className="p-6 border-b border-border bg-card/30 shrink-0">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold flex items-center gap-2 text-blue-800 dark:text-blue-400">
                <FileText className="h-7 w-7" /> Nuevo Despacho Electrónico
              </DialogTitle>
              <DialogDescription>
                Gestione la información operativa y financiera para el
                manifiesto oficial.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-muted">
            <form
              id="manifestForm"
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-10"
            >
              {saveError && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-lg flex items-start gap-3 animate-in fade-in">
                  <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
                  <div className="text-sm font-medium">{saveError}</div>
                </div>
              )}

              {/* Sección 1: Datos Operativos (Distribución horizontal en 4 columnas) */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Fecha Emisión
                  </label>
                  <input
                    type="date"
                    {...register("fecha_emision")}
                    className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Operación
                  </label>
                  <select
                    {...register("tipo_operacion")}
                    className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                  >
                    <option value="general">Transporte General</option>
                    <option value="importacion">Importación</option>
                    <option value="exportacion">Exportación</option>
                    <option value="urbano">Urbano / Última Milla</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Naturaleza
                  </label>
                  <select
                    {...register("naturaleza_carga")}
                    className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                  >
                    <option value="normal">Carga Normal</option>
                    <option value="peligrosa">Peligrosa / Químicos</option>
                    <option value="refrigerada">Refrigerada</option>
                    <option value="ganado">Ganado en Pie</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Ruta Logística
                  </label>
                  <select
                    {...register("ruta_id")}
                    className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                  >
                    <option value="">Seleccionar ruta...</option>
                    {routes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.origen} - {r.destino}
                      </option>
                    ))}
                  </select>
                  {errors.ruta_id && (
                    <p className="text-[10px] text-red-500 font-bold">
                      {errors.ruta_id.message as string}
                    </p>
                  )}
                </div>
              </div>

              {/* Sección 2: Asignación de Recursos (Con Segundo Conductor) */}
              <div className="bg-slate-50 dark:bg-slate-900/40 p-6 rounded-2xl border border-border space-y-5 shadow-sm">
                <h4 className="text-xs font-black flex items-center gap-2 text-primary uppercase tracking-widest border-b pb-3 border-border/50">
                  <Truck className="h-4 w-4" /> Asignación de Recursos
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold">
                      Vehículo (Placa)
                    </label>
                    <select
                      {...register("vehiculo_id")}
                      className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                    >
                      <option value="">Seleccionar vehículo...</option>
                      {vehicles
                        .filter((v) => v.estado !== "mantenimiento")
                        .map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.placa} ({v.marca})
                          </option>
                        ))}
                    </select>
                    {errors.vehiculo_id && (
                      <p className="text-[10px] text-red-500 font-bold">
                        {errors.vehiculo_id.message as string}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold">
                      Conductor Principal
                    </label>
                    <select
                      {...register("conductor_id")}
                      className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                    >
                      <option value="">Seleccionar...</option>
                      {drivers
                        .filter((d) => d.estado === "activo")
                        .map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.nombre}
                          </option>
                        ))}
                    </select>
                    {errors.conductor_id && (
                      <p className="text-[10px] text-red-500 font-bold">
                        {errors.conductor_id.message as string}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold flex items-center gap-1">
                      <Users className="h-3 w-3 text-muted-foreground" />{" "}
                      Segundo Conductor / Ayudante
                      <span className="text-[9px] text-blue-500 font-normal italic ml-1">
                        (Opcional)
                      </span>
                    </label>
                    <select
                      {...register("conductor_dos_id")}
                      className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                    >
                      <option value="">Sin acompañante registrado</option>
                      {drivers
                        .filter(
                          (d) =>
                            d.estado === "activo" &&
                            d.id !== selectedConductorPrincipal,
                        )
                        .map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.nombre} (ID: {d.cedula})
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Sección 3: Datos de Carga y Titular (Distribución equilibrada) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-5">
                  <h4 className="text-xs font-black flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300 border-b pb-2">
                    <Info className="h-4 w-4" /> Detalles de Carga
                  </h4>
                  <div className="space-y-2">
                    <label className="text-xs font-bold">
                      Descripción Detallada de Mercancía
                    </label>
                    <textarea
                      {...register("descripcion_carga")}
                      rows={3}
                      className="w-full border border-input rounded-md p-3 text-sm bg-background resize-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Ej: 25 TONELADAS DE TRIGO A GRANEL EN BULTOS"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold">
                        Empresa Remitente
                      </label>
                      <input
                        {...register("remitente")}
                        className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                        placeholder="Origen"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold">
                        Empresa Destinatario
                      </label>
                      <input
                        {...register("destinatario")}
                        className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                        placeholder="Destino final"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <h4 className="text-xs font-black flex items-center gap-2 uppercase tracking-widest text-slate-700 dark:text-slate-300 border-b pb-2">
                    <User className="h-4 w-4" /> Titular del Manifiesto
                  </h4>
                  <div className="space-y-2">
                    <label className="text-xs font-bold">
                      Nombre Titular (Quien recibe pago)
                    </label>
                    <input
                      {...register("titular_nombre")}
                      className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                      placeholder="Nombre completo"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold">
                      Cédula / NIT del Titular
                    </label>
                    <input
                      {...register("titular_cedula")}
                      className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                      placeholder="Documento ID"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold">
                        Lugar Pago Saldo
                      </label>
                      <input
                        {...register("lugar_pago_saldo")}
                        className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                        placeholder="Ciudad"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold">
                        Fecha Pago Estimada
                      </label>
                      <input
                        type="date"
                        {...register("fecha_pago_saldo")}
                        className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sección 4: Liquidación Financiera */}
              <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-700 shadow-2xl space-y-8">
                <h4 className="text-xs font-black flex items-center gap-2 border-b border-slate-700 pb-4 uppercase tracking-[0.2em] text-emerald-400">
                  <Calculator className="h-5 w-5" /> Liquidación del Viaje
                </h4>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400">
                      Valor Flete Pactado
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                      <input
                        type="number"
                        {...register("valor_flete", { valueAsNumber: true })}
                        className="w-full h-11 bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 text-sm text-emerald-400 font-bold focus:border-emerald-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400">
                      Anticipo Efectivo
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                      <input
                        type="number"
                        {...register("valor_anticipo", { valueAsNumber: true })}
                        className="w-full h-11 bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 text-sm text-orange-400 font-bold focus:border-orange-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400">
                      Rete-Fuente (1%)
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                      <input
                        type="number"
                        {...register("retencion_fuente", {
                          valueAsNumber: true,
                        })}
                        className="w-full h-11 bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 text-sm text-red-400 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400">
                      ICA / Otros
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                      <input
                        type="number"
                        {...register("retencion_ica", { valueAsNumber: true })}
                        className="w-full h-11 bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 text-sm text-red-400 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="flex gap-10">
                    <div className="flex items-center gap-3">
                      <label className="text-[10px] uppercase font-bold text-slate-400">
                        Responsable Cargue
                      </label>
                      <select
                        {...register("responsable_cargue")}
                        className="bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-200"
                      >
                        <option value="E">Empresa</option>
                        <option value="R">Remitente</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="text-[10px] uppercase font-bold text-slate-400">
                        Responsable Descargue
                      </label>
                      <select
                        {...register("responsable_descargue")}
                        className="bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-200"
                      >
                        <option value="E">Empresa</option>
                        <option value="D">Destinatario</option>
                      </select>
                    </div>
                  </div>
                  <div className="bg-slate-800/50 px-10 py-5 rounded-2xl border border-slate-700 text-right min-w-[280px]">
                    <p className="text-[11px] uppercase font-black text-emerald-500 tracking-widest mb-1">
                      Saldo Neto por Pagar
                    </p>
                    <h3 className="text-4xl font-black text-white">
                      {formatCurrency(watch("valor_neto_pagar"))}
                    </h3>
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div className="p-6 border-t border-border bg-muted/20 flex justify-end gap-4 shrink-0">
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="bg-background h-12 px-8"
            >
              Cancelar
            </Button>
            <Button
              form="manifestForm"
              type="submit"
              disabled={isSaving}
              className="min-w-[240px] h-12 text-base font-bold shadow-xl shadow-primary/20"
            >
              {isSaving ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <CheckCircle2 className="mr-2 h-5 w-5" />
              )}
              Confirmar Despacho
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
=======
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
