<<<<<<< HEAD
"use client";
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177

import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Plus, 
  Search, 
  Pencil, 
  Trash2, 
  Loader2, 
  Package, 
  AlertTriangle, 
  MapPin, 
  Filter, 
  Copy, 
  ShieldCheck, 
  Database, 
  Server,
  Globe // Added Globe icon
} from "lucide-react";
import Link from "../../../lib/link"; // Changed to use internal Link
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
import { CitySelect } from "../../../components/ui/city-select";

import { 
    getShipments, 
    createShipment, 
    updateShipment, 
    deleteShipment,
    transmitRemesaToRNDC 
} from "../../../lib/services/shipments";
import { Shipment, ShipmentFormData } from "../../../types/shipment";
import { mockShipments } from "../../../data/mock-shipments";

// --- SCHEMA ---
const shipmentSchema = z.object({
  cliente_remitente: z.string().min(2, "Remitente requerido"),
  cliente_destinatario: z.string().min(2, "Destinatario requerido"),
  ciudad_origen: z.string().min(3, "Origen requerido"),
  ciudad_destino: z.string().min(3, "Destino requerido"),
  direccion_entrega: z.string().min(5, "Dirección requerida"),
  descripcion: z.string().min(3, "Descripción requerida"),
  peso_kg: z.number().min(0.1, "Peso inválido"),
  valor_declarado: z.number().min(0, "Valor inválido"),
  estado: z.enum(['pendiente', 'recolectado', 'en_bodega', 'en_transito', 'entregado', 'novedad']),
});

export default function ShipmentsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingShipment, setEditingShipment] = useState<Shipment | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | React.ReactNode | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  
  // RNDC State
  const [isTransmitting, setIsTransmitting] = useState<string | null>(null);

  const { control, register, handleSubmit, reset, setValue, formState: { errors } } = useForm<ShipmentFormData>({
    resolver: zodResolver(shipmentSchema),
    defaultValues: { estado: 'pendiente', peso_kg: 0, valor_declarado: 0 }
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const data = await getShipments();
      setShipments(data);
    } catch (error) {
      console.log("Backend offline, using mocks");
      setShipments(mockShipments);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const onSubmit = async (data: ShipmentFormData) => {
    setIsSaving(true);
    setSaveError(null);
    try {
      if (editingShipment) {
        await updateShipment(editingShipment.id, data);
      } else {
        await createShipment(data);
      }
      await fetchData();
      setIsModalOpen(false);
    } catch (error: any) {
      console.error("Error Saving Shipment:", error);
      let msg = "Error desconocido.";
      if (typeof error === 'string') msg = error;
      else if (error?.message) msg = error.message;
      setSaveError(msg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if(!deleteId) return;
    try {
        await deleteShipment(deleteId);
        await fetchData();
    } catch(e) {
        setShipments(prev => prev.filter(s => s.id !== deleteId));
    }
    setDeleteId(null);
  }

  const handleTransmit = async (shipment: Shipment) => {
      setIsTransmitting(shipment.id);
      try {
          const updatedShipment = await transmitRemesaToRNDC(shipment);
          setShipments(prev => prev.map(s => s.id === shipment.id ? updatedShipment : s));
      } catch (error) {
          console.error(error);
          alert("Error al conectar con RNDC.");
      } finally {
          setIsTransmitting(null);
      }
  }

  const handleOpenModal = (shipment?: Shipment) => {
    setSaveError(null);
    if(shipment) {
        setEditingShipment(shipment);
        setValue("cliente_remitente", shipment.cliente_remitente);
        setValue("cliente_destinatario", shipment.cliente_destinatario);
        setValue("ciudad_origen", shipment.ciudad_origen);
        setValue("ciudad_destino", shipment.ciudad_destino);
        setValue("direccion_entrega", shipment.direccion_entrega);
        setValue("descripcion", shipment.descripcion);
        setValue("peso_kg", shipment.peso_kg);
        setValue("valor_declarado", shipment.valor_declarado);
        setValue("estado", shipment.estado);
    } else {
        setEditingShipment(null);
        reset({ estado: 'pendiente', peso_kg: 0, valor_declarado: 0 });
    }
    setIsModalOpen(true);
  }

  const filteredShipments = shipments.filter(s => {
      const matchSearch = s.guia.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.cliente_destinatario.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = statusFilter === 'all' || s.estado === statusFilter;
      return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
            <h2 className="text-3xl font-bold tracking-tight">Envíos / Remesas</h2>
            <p className="text-muted-foreground mt-1">Gestión de paquetería individual y expedición de Remesas RNDC.</p>
        </div>
        <div className="flex gap-2">
            <Button onClick={() => handleOpenModal()}><Plus className="mr-2 h-4 w-4" /> Nuevo Envío</Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center justify-between bg-card p-4 rounded-lg border shadow-sm">
         <div className="flex w-full sm:w-auto items-center gap-2 relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input 
                placeholder="Buscar Guía o Cliente..." 
                className="flex h-10 w-full sm:w-[300px] rounded-md border border-input bg-background px-3 pl-9 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
            />
         </div>
         <div className="relative w-full sm:w-48">
            <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
            <select 
                className="h-10 w-full appearance-none rounded-md border border-input bg-background pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
            >
                <option value="all">Todos</option>
                <option value="pendiente">Pendiente</option>
                <option value="en_transito">En Tránsito</option>
                <option value="entregado">Entregado</option>
            </select>
         </div>
      </div>

      <div className="rounded-md border bg-card shadow-sm">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Guía / RNDC</TableHead>
                    <TableHead>Origen / Destino</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Remesa</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading ? (
                    <TableRow><TableCell colSpan={6} className="text-center h-24"><Loader2 className="animate-spin h-6 w-6 mx-auto"/></TableCell></TableRow>
                ) : filteredShipments.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="text-center h-24 text-muted-foreground">No hay envíos registrados.</TableCell></TableRow>
                ) : (
                    filteredShipments.map(s => (
                        <TableRow key={s.id}>
                            <TableCell>
                                <div className="font-bold">{s.guia}</div>
                                <div className="text-xs text-muted-foreground truncate max-w-[150px]">{s.descripcion}</div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-1 text-sm">
                                    <span className="font-medium">{s.ciudad_origen.split(' - ')[0]}</span>
                                    <span className="text-muted-foreground">→</span>
                                    <span className="font-medium">{s.ciudad_destino.split(' - ')[0]}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="text-sm">{s.cliente_destinatario}</div>
                                <div className="text-xs text-muted-foreground truncate max-w-[150px]">{s.direccion_entrega}</div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={s.estado === 'entregado' ? 'success' : s.estado === 'pendiente' ? 'warning' : 'info'}>
                                    {s.estado.replace('_', ' ').toUpperCase()}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                {s.rndc_estado === 'autorizado' ? (
                                    <Badge variant="success" className="text-[10px] px-1.5 h-5 flex gap-1 w-fit border-green-200 bg-green-50 text-green-700">
                                        <ShieldCheck className="h-3 w-3" /> {s.rndc_numero_radicado?.slice(-6) || 'OK'}
                                    </Badge>
                                ) : (
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        className="h-6 text-[10px] px-2 border-orange-200 text-orange-700 hover:bg-orange-50"
                                        onClick={() => handleTransmit(s)}
                                        disabled={!!isTransmitting}
                                    >
                                        {isTransmitting === s.id ? (
                                            <Loader2 className="h-3 w-3 animate-spin" />
                                        ) : (
                                            <>
                                                <Server className="h-3 w-3 mr-1" /> Expedir
                                            </>
                                        )}
                                    </Button>
                                )}
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-1">
                                    <Button 
                                        variant="ghost" 
                                        size="icon" 
                                        onClick={() => navigator.clipboard.writeText(s.guia)} 
                                        title="Copiar Guía"
                                    >
                                        <Copy className="h-4 w-4 text-muted-foreground"/>
                                    </Button>
                                    <Button variant="ghost" size="icon" onClick={() => handleOpenModal(s)}><Pencil className="h-4 w-4 text-muted-foreground"/></Button>
                                    <Button variant="ghost" size="icon" onClick={() => setDeleteId(s.id)}><Trash2 className="h-4 w-4 text-destructive"/></Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
                <DialogTitle>{editingShipment ? 'Editar Envío' : 'Registrar Envío'}</DialogTitle>
                <DialogDescription>Detalles de la mercancía y destino.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
                
                {saveError && (
                    <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md flex items-start gap-3 border border-destructive/20 overflow-hidden break-words">
                        {typeof saveError === 'string' ? (
                            <>
                                <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                                <div className="flex-1 max-w-full overflow-x-auto">{saveError}</div>
                            </>
                        ) : (
                            saveError
                        )}
                    </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Origen</label>
                        <Controller control={control} name="ciudad_origen" render={({field}) => (
                            <CitySelect value={field.value} onChange={field.onChange} placeholder="Origen" />
                        )}/>
                        {errors.ciudad_origen && <span className="text-xs text-destructive">Requerido</span>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Destino</label>
                        <Controller control={control} name="ciudad_destino" render={({field}) => (
                            <CitySelect value={field.value} onChange={field.onChange} placeholder="Destino" />
                        )}/>
                        {errors.ciudad_destino && <span className="text-xs text-destructive">Requerido</span>}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Remitente</label>
                        <input {...register("cliente_remitente")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        {errors.cliente_remitente && <span className="text-xs text-destructive">Requerido</span>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Destinatario</label>
                        <input {...register("cliente_destinatario")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        {errors.cliente_destinatario && <span className="text-xs text-destructive">Requerido</span>}
                    </div>
                </div>
                
                <div className="space-y-2">
                    <label className="text-sm font-medium">Dirección Entrega</label>
                    <input {...register("direccion_entrega")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                    {errors.direccion_entrega && <span className="text-xs text-destructive">Requerido</span>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Contenido</label>
                    <textarea {...register("descripcion")} className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm resize-none" rows={2} />
                    {errors.descripcion && <span className="text-xs text-destructive">Requerido</span>}
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Peso (Kg)</label>
                        <input type="number" {...register("peso_kg", {valueAsNumber: true})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Valor Decl.</label>
                        <input type="number" {...register("valor_declarado", {valueAsNumber: true})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Estado</label>
                        <select {...register("estado")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="pendiente">Pendiente</option>
                            <option value="recolectado">Recolectado</option>
                            <option value="en_bodega">En Bodega</option>
                            <option value="en_transito">En Tránsito</option>
                            <option value="entregado">Entregado</option>
                            <option value="novedad">Novedad</option>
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
      
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="sm:max-w-[400px]">
            <DialogHeader><DialogTitle>¿Eliminar Envío?</DialogTitle></DialogHeader>
            <DialogFooter>
                <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancelar</Button>
                <Button variant="destructive" onClick={handleDelete}>Eliminar</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
