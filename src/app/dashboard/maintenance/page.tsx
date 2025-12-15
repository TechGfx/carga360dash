
"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
// ... imports
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Plus, 
  Search, 
  Pencil, 
  Trash2, 
  Loader2,
  Wrench,
  Calendar,
  DollarSign,
  Filter,
  CarFront,
  AlertOctagon,
  CheckCircle2,
  Clock,
  Gauge,
  AlertCircle,
  Copy, 
  Database, 
  ShieldCheck 
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";

import { getMaintenanceRecords, createMaintenance, updateMaintenance, deleteMaintenance } from "../../../lib/services/maintenance";
import { getVehicles } from "../../../lib/services/vehicles";
import { MaintenanceRecord, MaintenanceFormData } from "../../../types/maintenance";
import { Vehicle } from "../../../types/vehicle";
import { mockMaintenance } from "../../../data/mock-maintenance";

// Schema
const maintenanceSchema = z.object({
  vehiculo_id: z.string().min(1, "Selecciona un vehículo"),
  fecha_entrada: z.string().min(1, "Fecha requerida"),
  fecha_salida: z.string().optional(),
  tipo: z.enum(['preventivo', 'correctivo', 'llantas', 'aceite', 'lavado', 'legal']),
  descripcion: z.string().min(5, "Describe el trabajo realizado"),
  taller_proveedor: z.string().min(3, "Proveedor requerido"),
  costo_total: z.number().min(0, "Costo inválido"),
  kilometraje_actual: z.number().min(0, "Kilometraje requerido"),
  estado: z.enum(['programado', 'en_proceso', 'finalizado', 'cancelado']),
  factura_ref: z.string().optional()
});

export default function MaintenancePage() {
  const [records, setRecords] = useState<MaintenanceRecord[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Stats
  const [totalCost, setTotalCost] = useState(0);
  const [activeRepairs, setActiveRepairs] = useState(0);

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<MaintenanceRecord | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | React.ReactNode | null>(null); 
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<MaintenanceFormData>({
    resolver: zodResolver(maintenanceSchema),
    defaultValues: {
      estado: 'programado',
      tipo: 'preventivo',
      costo_total: 0,
      kilometraje_actual: 0
    }
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [maintData, vehiclesData] = await Promise.all([
        getMaintenanceRecords(),
        getVehicles().catch(() => [])
      ]);
      setRecords(maintData);
      setVehicles(vehiclesData as Vehicle[]);

      // Calculate Stats
      const cost = maintData.reduce((sum, r) => sum + r.costo_total, 0);
      const active = maintData.filter(r => r.estado === 'en_proceso' || r.estado === 'programado').length;
      setTotalCost(cost);
      setActiveRepairs(active);

    } catch (error) {
      console.log("Using mocks");
      setRecords(mockMaintenance);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const onSubmit = async (data: MaintenanceFormData) => {
    setIsSaving(true);
    setSaveError(null);
    try {
      if (editingRecord) {
        await updateMaintenance(editingRecord.id, data);
      } else {
        await createMaintenance(data);
      }
      await fetchData();
      setIsModalOpen(false);
    } catch (error: any) {
      console.error(error);
      const msg = typeof error?.message === 'string' ? error.message : "Error al guardar el mantenimiento.";
      setSaveError(msg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMaintenance(deleteId);
      await fetchData();
    } catch (e) {
      setRecords(prev => prev.filter(r => r.id !== deleteId));
    }
    setDeleteId(null);
  };

  const handleOpenModal = (record?: MaintenanceRecord) => {
    setSaveError(null);
    if (record) {
      setEditingRecord(record);
      setValue("vehiculo_id", record.vehiculo_id);
      setValue("fecha_entrada", record.fecha_entrada);
      setValue("fecha_salida", record.fecha_salida || "");
      setValue("tipo", record.tipo);
      setValue("descripcion", record.descripcion);
      setValue("taller_proveedor", record.taller_proveedor);
      setValue("costo_total", record.costo_total);
      setValue("kilometraje_actual", record.kilometraje_actual);
      setValue("estado", record.estado);
      setValue("factura_ref", record.factura_ref || "");
    } else {
      setEditingRecord(null);
      reset({
        estado: 'programado',
        tipo: 'preventivo',
        costo_total: 0,
        kilometraje_actual: 0,
        fecha_entrada: new Date().toISOString().split('T')[0]
      });
    }
    setIsModalOpen(true);
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(val);

  const filteredRecords = records.filter(r => {
    const matchSearch = r.vehiculo_placa?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        r.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        r.taller_proveedor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'all' || r.estado === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Mantenimiento y Costos</h2>
          <p className="text-muted-foreground mt-1">Control de taller, repuestos y gastos operativos de la flota.</p>
        </div>
        <Button onClick={() => handleOpenModal()}><Plus className="mr-2 h-4 w-4" /> Registrar Mantenimiento</Button>
      </div>

      {/* KPI Cards - Fixed Colors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <DollarSign className="h-6 w-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-muted-foreground">Gasto Total (Histórico)</p>
                <h3 className="text-2xl font-bold text-foreground">{formatCurrency(totalCost)}</h3>
            </div>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                <Wrench className="h-6 w-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-muted-foreground">En Taller / Programados</p>
                <h3 className="text-2xl font-bold text-foreground">{activeRepairs} Vehículos</h3>
            </div>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-muted-foreground">Disponibilidad Flota</p>
                <h3 className="text-2xl font-bold text-foreground">92%</h3>
            </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 bg-card p-4 rounded-lg border border-border shadow-sm">
         <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input 
                placeholder="Buscar por placa, taller o descripción..." 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 pl-9 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
            />
         </div>
         <div className="relative w-48">
            <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
            <select 
                className="h-10 w-full appearance-none rounded-md border border-input bg-background pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
            >
                <option value="all">Todos</option>
                <option value="programado">Programados</option>
                <option value="en_proceso">En Taller</option>
                <option value="finalizado">Finalizados</option>
            </select>
         </div>
      </div>

      <div className="rounded-md border bg-card shadow-sm">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Fecha / Estado</TableHead>
                    <TableHead>Vehículo</TableHead>
                    <TableHead>Detalle Trabajo</TableHead>
                    <TableHead>Proveedor</TableHead>
                    <TableHead>Costo</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading ? (
                    <TableRow><TableCell colSpan={6} className="text-center h-24"><Loader2 className="animate-spin h-6 w-6 mx-auto"/></TableCell></TableRow>
                ) : filteredRecords.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="text-center h-24 text-muted-foreground">No hay registros de mantenimiento.</TableCell></TableRow>
                ) : (
                    filteredRecords.map(r => (
                        <TableRow key={r.id}>
                            <TableCell>
                                <div className="flex flex-col gap-1">
                                    <span className="font-medium text-sm">{r.fecha_entrada}</span>
                                    <Badge variant={
                                        r.estado === 'finalizado' ? 'success' :
                                        r.estado === 'en_proceso' ? 'warning' :
                                        r.estado === 'programado' ? 'info' : 'destructive'
                                    } className="w-fit text-[10px] px-1.5 py-0 h-5">
                                        {r.estado.replace('_', ' ').toUpperCase()}
                                    </Badge>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <CarFront className="h-4 w-4 text-muted-foreground" />
                                    <span className="font-bold">{r.vehiculo_placa}</span>
                                </div>
                                <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                    <Gauge className="h-3 w-3" /> {r.kilometraje_actual.toLocaleString()} km
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="font-medium capitalize text-sm">{r.tipo}</div>
                                <div className="text-xs text-muted-foreground truncate max-w-[200px]">{r.descripcion}</div>
                            </TableCell>
                            <TableCell>
                                <div className="text-sm">{r.taller_proveedor}</div>
                                {r.factura_ref && <div className="text-xs text-muted-foreground">Ref: {r.factura_ref}</div>}
                            </TableCell>
                            <TableCell className="font-mono font-medium">
                                {formatCurrency(r.costo_total)}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" onClick={() => handleOpenModal(r)}><Pencil className="h-4 w-4 text-muted-foreground"/></Button>
                                <Button variant="ghost" size="icon" onClick={() => setDeleteId(r.id)}><Trash2 className="h-4 w-4 text-destructive"/></Button>
                            </TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
      </div>

      {/* Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px] bg-card border border-border">
            <DialogHeader>
                <DialogTitle>Mantenimiento</DialogTitle>
                <DialogDescription>Detalles del servicio técnico realizado.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
                {saveError && (
                    <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md flex items-start gap-2">
                        {typeof saveError === 'string' ? (
                             <>
                                <AlertCircle className="h-4 w-4 mt-0.5" />
                                <div>{saveError}</div>
                             </>
                        ) : (
                            saveError
                        )}
                    </div>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Vehículo</label>
                        <select {...register("vehiculo_id")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground">
                            <option value="">Seleccionar...</option>
                            {vehicles.map(v => <option key={v.id} value={v.id}>{v.placa} ({v.marca})</option>)}
                        </select>
                        {errors.vehiculo_id && <span className="text-xs text-destructive">Requerido</span>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Tipo de Servicio</label>
                        <select {...register("tipo")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground">
                            <option value="preventivo">Preventivo</option>
                            <option value="correctivo">Correctivo (Reparación)</option>
                            <option value="llantas">Llantas</option>
                            <option value="aceite">Aceite y Filtros</option>
                            <option value="lavado">Lavado / Estética</option>
                            <option value="legal">Trámite Legal</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Fecha Entrada</label>
                        <input type="date" {...register("fecha_entrada")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground" />
                        {errors.fecha_entrada && <span className="text-xs text-destructive">Requerida</span>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Fecha Salida (Est.)</label>
                        <input type="date" {...register("fecha_salida")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Descripción del Trabajo</label>
                    <textarea {...register("descripcion")} rows={2} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm resize-none text-foreground" placeholder="Detalle de reparaciones..." />
                    {errors.descripcion && <span className="text-xs text-destructive">Requerido</span>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Taller / Proveedor</label>
                        <input {...register("taller_proveedor")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground" placeholder="Nombre del taller" />
                        {errors.taller_proveedor && <span className="text-xs text-destructive">Requerido</span>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Costo Total</label>
                        <input type="number" {...register("costo_total", {valueAsNumber: true})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground" />
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                     <div className="space-y-2">
                        <label className="text-sm font-medium">Kilometraje</label>
                        <input type="number" {...register("kilometraje_actual", {valueAsNumber: true})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">No. Factura</label>
                        <input {...register("factura_ref")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground" placeholder="Opcional" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Estado Actual</label>
                        <select {...register("estado")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground">
                            <option value="programado">Programado</option>
                            <option value="en_proceso">En Proceso</option>
                            <option value="finalizado">Finalizado</option>
                            <option value="cancelado">Cancelado</option>
                        </select>
                    </div>
                </div>

                <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                    <Button type="submit" disabled={isSaving}>{isSaving ? <Loader2 className="animate-spin h-4 w-4"/> : 'Guardar'}</Button>
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>
      
      {/* Delete Dialog */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="sm:max-w-[400px]">
            <DialogHeader><DialogTitle>¿Eliminar registro?</DialogTitle></DialogHeader>
            <DialogFooter>
                <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancelar</Button>
                <Button variant="destructive" onClick={handleDelete}>Eliminar</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
