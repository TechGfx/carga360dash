"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
<<<<<<< HEAD
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Loader2,
  Truck,
  CheckCircle2,
  Server,
  CarFront,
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
} from "../../../components/ui/dialog";
import {
  getVehicles,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  transmitVehicleToRNDC,
} from "../../../lib/services/vehicles";
=======
import { 
  Plus, Search, Pencil, Trash2, Loader2, Truck, CheckCircle2, Server, CarFront
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../../components/ui/dialog";
import { getVehicles, createVehicle, updateVehicle, deleteVehicle, transmitVehicleToRNDC } from "../../../lib/services/vehicles";
>>>>>>> 9512943437e087233e544770178480df0f8c6177
import { Vehicle, VehicleFormData } from "../../../types/vehicle";

const vehicleSchema = z.object({
  placa: z.string().min(6, "Placa inválida (AAA-000)"),
  marca: z.string().min(2, "Marca requerida"),
<<<<<<< HEAD
  modelo: z.string().min(4, "Modelo inválido"),
  tipo: z.enum(["turbo", "sencillo", "doble_troque", "tractomula", "mini_van"]),
  combustible: z.enum(["diesel", "gas", "corriente"]),
  capacidad_kg: z.number().min(100, "Capacidad requerida"),
  vencimiento_soat: z.string().min(10, "Fecha requerida"),
  vencimiento_tecnomecanica: z.string().min(10, "Fecha requerida"),
  estado: z.enum(["activo", "inactivo", "mantenimiento", "en_ruta"]),
  placa_remolque: z.string().optional(),
=======
  modelo: z.number().min(1980, "Modelo inválido"),
  tipo: z.enum(['turbo', 'sencillo', 'doble_troque', 'tractomula', 'mini_van']),
  combustible: z.enum(['diesel', 'gas', 'corriente']),
  capacidad_kg: z.number().min(100, "Capacidad requerida"),
  vencimiento_soat: z.string().min(10, "Fecha requerida"),
  vencimiento_tecnomecanica: z.string().min(10, "Fecha requerida"),
  estado: z.enum(['activo', 'inactivo', 'mantenimiento', 'en_ruta']),
  placa_remolque: z.string().optional()
>>>>>>> 9512943437e087233e544770178480df0f8c6177
});

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
<<<<<<< HEAD

=======
  
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isTransmitting, setIsTransmitting] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

<<<<<<< HEAD
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      estado: "activo",
      modelo: new Date().getFullYear().toString(),
      capacidad_kg: 0,
    },
=======
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: { estado: 'activo', modelo: new Date().getFullYear(), capacidad_kg: 0 }
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const data = await getVehicles();
      setVehicles(data);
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

  const handleOpenModal = (vehicle?: Vehicle) => {
    setSaveError(null);
    if (vehicle) {
      setEditingVehicle(vehicle);
      setValue("placa", vehicle.placa);
      setValue("marca", vehicle.marca);
      setValue("modelo", vehicle.modelo);
      setValue("tipo", vehicle.tipo);
      setValue("combustible", vehicle.combustible);
      setValue("capacidad_kg", vehicle.capacidad_kg);
      setValue("vencimiento_soat", vehicle.vencimiento_soat);
      setValue("vencimiento_tecnomecanica", vehicle.vencimiento_tecnomecanica);
      setValue("estado", vehicle.estado);
      setValue("placa_remolque", vehicle.placa_remolque || "");
    } else {
      setEditingVehicle(null);
      reset({
        estado: "activo",
        modelo: new Date().getFullYear().toString(),
        capacidad_kg: 0,
      });
=======
  useEffect(() => { fetchData(); }, []);

  const handleOpenModal = (vehicle?: Vehicle) => {
    setSaveError(null);
    if(vehicle) {
        setEditingVehicle(vehicle);
        setValue("placa", vehicle.placa);
        setValue("marca", vehicle.marca);
        setValue("modelo", vehicle.modelo);
        setValue("tipo", vehicle.tipo);
        setValue("combustible", vehicle.combustible);
        setValue("capacidad_kg", vehicle.capacidad_kg);
        setValue("vencimiento_soat", vehicle.vencimiento_soat);
        setValue("vencimiento_tecnomecanica", vehicle.vencimiento_tecnomecanica);
        setValue("estado", vehicle.estado);
        setValue("placa_remolque", vehicle.placa_remolque || "");
    } else {
        setEditingVehicle(null);
        reset({ estado: 'activo', modelo: new Date().getFullYear(), capacidad_kg: 0 });
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    }
    setIsModalOpen(true);
  };

  const onSubmit = async (data: VehicleFormData) => {
    setIsSaving(true);
    setSaveError(null);
    try {
      if (editingVehicle) {
        await updateVehicle(editingVehicle.id, data);
      } else {
        await createVehicle(data);
      }
      await fetchData();
      setIsModalOpen(false);
    } catch (e: any) {
<<<<<<< HEAD
      setSaveError(e.message || "Error al guardar");
=======
        setSaveError(e.message || "Error al guardar");
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
<<<<<<< HEAD
    if (!deleteId) return;
    await deleteVehicle(deleteId);
    await fetchData();
    setDeleteId(null);
  };

  const handleTransmit = async (vehicle: Vehicle) => {
    setIsTransmitting(vehicle.id);
    try {
      const updated = await transmitVehicleToRNDC(vehicle);
      setVehicles((prev) =>
        prev.map((v) => (v.id === vehicle.id ? updated : v)),
      );
    } catch (e) {
      alert("Error conectando con RNDC");
    } finally {
      setIsTransmitting(null);
    }
  };

  const filteredVehicles = vehicles.filter((v) =>
    v.placa.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Vehículos</h2>
          <p className="text-muted-foreground mt-1">
            Gestión de flota y documentación.
          </p>
        </div>
        <Button onClick={() => handleOpenModal()} className="gap-2">
          <Plus className="h-4 w-4" /> Nuevo Vehículo
        </Button>
      </div>

      <div className="flex gap-4 items-center bg-card p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Buscar placa..."
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 pl-9 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-md border bg-card shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Placa / Marca</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Capacidad</TableHead>
              <TableHead>Vencimientos</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>RNDC</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  <Loader2 className="animate-spin mx-auto" />
                </TableCell>
              </TableRow>
            ) : (
              filteredVehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell>
                    <div className="font-bold flex items-center gap-2">
                      <CarFront className="h-4 w-4 text-muted-foreground" />{" "}
                      {vehicle.placa}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {vehicle.marca} {vehicle.modelo}
                    </div>
                  </TableCell>
                  <TableCell className="capitalize">
                    {vehicle.tipo.replace("_", " ")}
                  </TableCell>
                  <TableCell>
                    {vehicle.capacidad_kg.toLocaleString()} kg
                  </TableCell>
                  <TableCell>
                    <div className="text-xs space-y-1">
                      <div className="flex gap-1">
                        <span className="font-semibold">SOAT:</span>{" "}
                        {vehicle.vencimiento_soat}
                      </div>
                      <div className="flex gap-1">
                        <span className="font-semibold">TM:</span>{" "}
                        {vehicle.vencimiento_tecnomecanica}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        vehicle.estado === "activo"
                          ? "success"
                          : vehicle.estado === "mantenimiento"
                            ? "warning"
                            : "neutral"
                      }
                    >
                      {vehicle.estado.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {vehicle.rndc_registrado ? (
                      <Badge
                        variant="success"
                        className="text-[10px] px-1.5 h-5 flex gap-1 w-fit border-green-200 bg-green-50 text-green-700"
                      >
                        <CheckCircle2 className="h-3 w-3" /> OK
                      </Badge>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-6 text-[10px] px-2 border-orange-200 text-orange-700 hover:bg-orange-50 dark:border-orange-900/50 dark:text-orange-400 dark:hover:bg-orange-900/20"
                        onClick={() => handleTransmit(vehicle)}
                        disabled={!!isTransmitting}
                      >
                        {isTransmitting === vehicle.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <>
                            <Server className="h-3 w-3 mr-1" /> Radicar
                          </>
                        )}
                      </Button>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenModal(vehicle)}
                    >
                      <Pencil className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteId(vehicle.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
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
            <DialogTitle>
              {editingVehicle ? "Editar Vehículo" : "Nuevo Vehículo"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
            {saveError && (
              <div className="p-2 bg-destructive/10 text-destructive text-sm rounded">
                {saveError}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">Placa</label>
                <input
                  {...register("placa")}
                  className="w-full h-9 border rounded px-2 text-sm uppercase"
                />
                {errors.placa && (
                  <span className="text-xs text-destructive">
                    {errors.placa.message}
                  </span>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Marca</label>
                <select
                  {...register("marca")}
                  className="w-full h-9 border border-input rounded px-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Seleccionar marca...</option>
                  <option value="Chevrolet">Chevrolet</option>
                  <option value="Kenworth">Kenworth</option>
                  <option value="International">International</option>
                  <option value="Foton">Foton</option>
                  <option value="Freightliner">Freightliner</option>
                  <option value="Hino">Hino</option>
                  <option value="Isuzu">Isuzu</option>
                  <option value="Renault">Renault</option>
                  <option value="Volvo">Volvo</option>
                  <option value="Mercedes-Benz">Mercedes-Benz</option>
                  <option value="JAC">JAC</option>
                  <option value="Scania">Scania</option>
                  <option value="Mack">Mack</option>
                  <option value="OTRA">Otra Marca...</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">Modelo</label>
                <input
                  type="text"
                  {...register("modelo")}
                  className="w-full h-9 border rounded px-2 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Tipo</label>
                <select
                  {...register("tipo")}
                  className="w-full h-9 border rounded px-2 text-sm"
                >
                  <option value="turbo">Turbo</option>
                  <option value="sencillo">Sencillo</option>
                  <option value="doble_troque">Doble Troque</option>
                  <option value="tractomula">Tractomula</option>
                  <option value="mini_van">Mini Van</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Combustible</label>
                <select
                  {...register("combustible")}
                  className="w-full h-9 border rounded px-2 text-sm"
                >
                  <option value="diesel">Diesel</option>
                  <option value="gas">Gas</option>
                  <option value="corriente">Gasolina</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">Capacidad (Kg)</label>
                <input
                  type="number"
                  {...register("capacidad_kg", { valueAsNumber: true })}
                  className="w-full h-9 border rounded px-2 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Placa Remolque</label>
                <input
                  {...register("placa_remolque")}
                  className="w-full h-9 border rounded px-2 text-sm uppercase"
                  placeholder="Opcional"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">Vence SOAT</label>
                <input
                  type="date"
                  {...register("vencimiento_soat")}
                  className="w-full h-9 border rounded px-2 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Vence Tecno</label>
                <input
                  type="date"
                  {...register("vencimiento_tecnomecanica")}
                  className="w-full h-9 border rounded px-2 text-sm"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Estado</label>
              <select
                {...register("estado")}
                className="w-full h-9 border rounded px-2 text-sm"
              >
                <option value="activo">Activo</option>
                <option value="mantenimiento">Mantenimiento</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? <Loader2 className="animate-spin" /> : "Guardar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>¿Eliminar Vehículo?</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setDeleteId(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
=======
      if(!deleteId) return;
      await deleteVehicle(deleteId);
      await fetchData();
      setDeleteId(null);
  };

  const handleTransmit = async (vehicle: Vehicle) => {
      setIsTransmitting(vehicle.id);
      try {
          const updated = await transmitVehicleToRNDC(vehicle);
          setVehicles(prev => prev.map(v => v.id === vehicle.id ? updated : v));
      } catch(e) {
          alert("Error conectando con RNDC");
      } finally {
          setIsTransmitting(null);
      }
  };

  const filteredVehicles = vehicles.filter(v => v.placa.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Vehículos</h2>
                <p className="text-muted-foreground mt-1">Gestión de flota y documentación.</p>
            </div>
            <Button onClick={() => handleOpenModal()} className="gap-2"><Plus className="h-4 w-4"/> Nuevo Vehículo</Button>
        </div>

        <div className="flex gap-4 items-center bg-card p-4 rounded-lg border shadow-sm">
            <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <input 
                    placeholder="Buscar placa..." 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 pl-9 text-sm"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        <div className="rounded-md border bg-card shadow-sm">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Placa / Marca</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Capacidad</TableHead>
                        <TableHead>Vencimientos</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>RNDC</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? <TableRow><TableCell colSpan={7} className="h-24 text-center"><Loader2 className="animate-spin mx-auto"/></TableCell></TableRow> : 
                    filteredVehicles.map(vehicle => (
                        <TableRow key={vehicle.id}>
                            <TableCell>
                                <div className="font-bold flex items-center gap-2"><CarFront className="h-4 w-4 text-muted-foreground"/> {vehicle.placa}</div>
                                <div className="text-xs text-muted-foreground">{vehicle.marca} {vehicle.modelo}</div>
                            </TableCell>
                            <TableCell className="capitalize">{vehicle.tipo.replace('_', ' ')}</TableCell>
                            <TableCell>{vehicle.capacidad_kg.toLocaleString()} kg</TableCell>
                            <TableCell>
                                <div className="text-xs space-y-1">
                                    <div className="flex gap-1"><span className="font-semibold">SOAT:</span> {vehicle.vencimiento_soat}</div>
                                    <div className="flex gap-1"><span className="font-semibold">TM:</span> {vehicle.vencimiento_tecnomecanica}</div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={vehicle.estado === 'activo' ? 'success' : vehicle.estado === 'mantenimiento' ? 'warning' : 'neutral'}>
                                    {vehicle.estado.toUpperCase()}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                {vehicle.rndc_registrado ? (
                                    <Badge variant="success" className="text-[10px] px-1.5 h-5 flex gap-1 w-fit border-green-200 bg-green-50 text-green-700">
                                        <CheckCircle2 className="h-3 w-3" /> OK
                                    </Badge>
                                ) : (
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        className="h-6 text-[10px] px-2 border-orange-200 text-orange-700 hover:bg-orange-50 dark:border-orange-900/50 dark:text-orange-400 dark:hover:bg-orange-900/20"
                                        onClick={() => handleTransmit(vehicle)}
                                        disabled={!!isTransmitting}
                                    >
                                        {isTransmitting === vehicle.id ? (
                                            <Loader2 className="h-3 w-3 animate-spin" />
                                        ) : (
                                            <>
                                                <Server className="h-3 w-3 mr-1" /> Radicar
                                            </>
                                        )}
                                    </Button>
                                )}
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" onClick={() => handleOpenModal(vehicle)}><Pencil className="h-4 w-4 text-muted-foreground"/></Button>
                                <Button variant="ghost" size="icon" onClick={() => setDeleteId(vehicle.id)}><Trash2 className="h-4 w-4 text-destructive"/></Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader><DialogTitle>{editingVehicle ? 'Editar Vehículo' : 'Nuevo Vehículo'}</DialogTitle></DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
                    {saveError && <div className="p-2 bg-destructive/10 text-destructive text-sm rounded">{saveError}</div>}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1"><label className="text-sm font-medium">Placa</label><input {...register("placa")} className="w-full h-9 border rounded px-2 text-sm uppercase"/>{errors.placa && <span className="text-xs text-destructive">{errors.placa.message}</span>}</div>
                        <div className="space-y-1"><label className="text-sm font-medium">Marca</label><input {...register("marca")} className="w-full h-9 border rounded px-2 text-sm"/></div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-1"><label className="text-sm font-medium">Modelo</label><input type="number" {...register("modelo", {valueAsNumber:true})} className="w-full h-9 border rounded px-2 text-sm"/></div>
                        <div className="space-y-1"><label className="text-sm font-medium">Tipo</label>
                            <select {...register("tipo")} className="w-full h-9 border rounded px-2 text-sm">
                                <option value="turbo">Turbo</option><option value="sencillo">Sencillo</option><option value="doble_troque">Doble Troque</option><option value="tractomula">Tractomula</option><option value="mini_van">Mini Van</option>
                            </select>
                        </div>
                        <div className="space-y-1"><label className="text-sm font-medium">Combustible</label>
                            <select {...register("combustible")} className="w-full h-9 border rounded px-2 text-sm">
                                <option value="diesel">Diesel</option><option value="gas">Gas</option><option value="corriente">Gasolina</option>
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1"><label className="text-sm font-medium">Capacidad (Kg)</label><input type="number" {...register("capacidad_kg", {valueAsNumber:true})} className="w-full h-9 border rounded px-2 text-sm"/></div>
                        <div className="space-y-1"><label className="text-sm font-medium">Placa Remolque</label><input {...register("placa_remolque")} className="w-full h-9 border rounded px-2 text-sm uppercase" placeholder="Opcional"/></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1"><label className="text-sm font-medium">Vence SOAT</label><input type="date" {...register("vencimiento_soat")} className="w-full h-9 border rounded px-2 text-sm"/></div>
                        <div className="space-y-1"><label className="text-sm font-medium">Vence Tecno</label><input type="date" {...register("vencimiento_tecnomecanica")} className="w-full h-9 border rounded px-2 text-sm"/></div>
                    </div>
                    <div className="space-y-1"><label className="text-sm font-medium">Estado</label>
                        <select {...register("estado")} className="w-full h-9 border rounded px-2 text-sm">
                            <option value="activo">Activo</option><option value="mantenimiento">Mantenimiento</option><option value="inactivo">Inactivo</option>
                        </select>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                        <Button type="submit" disabled={isSaving}>{isSaving ? <Loader2 className="animate-spin"/> : "Guardar"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>

        <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
            <DialogContent className="sm:max-w-[400px]">
                <DialogHeader><DialogTitle>¿Eliminar Vehículo?</DialogTitle></DialogHeader>
                <DialogFooter>
                    <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancelar</Button>
                    <Button variant="destructive" onClick={handleDelete}>Eliminar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
  );
}
>>>>>>> 9512943437e087233e544770178480df0f8c6177
