
"use client";

import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
// ... (rest of imports identical)
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Plus, 
  Search, 
  Pencil, 
  Trash2, 
  Loader2,
  AlertTriangle,
  ArrowRight,
  Map,
  Filter,
  CheckCircle2,
  XCircle,
  Copy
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
import { CitySelect } from "../../../components/ui/city-select";
import { 
  getRoutes, 
  createRoute, 
  updateRoute, 
  deleteRoute 
} from "../../../lib/services/routes";
import { Route, RouteFormData } from "../../../types/route";
import { mockRoutes } from "../../../data/mock-routes";

// --- VALIDATION SCHEMA ---
const routeSchema = z.object({
  origen: z.string().min(3, "Debe seleccionar un origen"),
  destino: z.string().min(3, "Debe seleccionar un destino"),
  distancia_km: z.number().min(1, "La distancia debe ser mayor a 0"),
  tiempo_estimado_horas: z.number().min(0.1, "El tiempo debe ser mayor a 0"),
  costo_base: z.number().min(0, "El costo no puede ser negativo"),
  estado: z.enum(["activa", "inactiva"])
}).refine((data) => data.origen.toLowerCase() !== data.destino.toLowerCase(), {
  message: "El origen y el destino no pueden ser iguales",
  path: ["destino"],
});

export default function RoutesPage() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filtering & Pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<'all' | 'activa' | 'inactiva'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 7;

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState<Route | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | React.ReactNode | null>(null);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Form Setup
  const { 
    control,
    register, 
    handleSubmit, 
    reset, 
    setValue,
    formState: { errors } 
  } = useForm<RouteFormData>({
    resolver: zodResolver(routeSchema),
    defaultValues: {
      estado: 'activa',
      origen: '',
      destino: '',
      distancia_km: 0,
      tiempo_estimado_horas: 0,
      costo_base: 0
    }
  });

  // --- FETCH DATA ---
  const fetchRoutes = async () => {
    setIsLoading(true);
    try {
      const data = await getRoutes();
      setRoutes(data);
    } catch (error) {
      console.log("Using mock data (Backend unavailable or table missing)");
      setRoutes(mockRoutes);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // --- HANDLERS ---
  const handleOpenModal = (route?: Route) => {
    setSaveError(null);
    if (route) {
      setEditingRoute(route);
      setValue("origen", route.origen);
      setValue("destino", route.destino);
      setValue("distancia_km", route.distancia_km);
      setValue("tiempo_estimado_horas", route.tiempo_estimado_horas);
      setValue("costo_base", route.costo_base);
      setValue("estado", route.estado);
    } else {
      setEditingRoute(null);
      reset({ 
        estado: 'activa',
        origen: '',
        destino: '',
        distancia_km: 0,
        tiempo_estimado_horas: 0,
        costo_base: 0
      }); 
    }
    setIsModalOpen(true);
  };

  const onSubmit = async (data: RouteFormData) => {
    setIsSaving(true);
    setSaveError(null);

    try {
      if (editingRoute) {
        await updateRoute(editingRoute.id, data);
      } else {
        await createRoute(data);
      }
      
      await fetchRoutes();
      setIsModalOpen(false);
      
    } catch (error: any) {
      console.error("Submit Error:", error);
      
      // Ensure msg is always a string
      let msg = typeof error?.message === 'string' ? error.message : "Error al guardar la ruta";
      
      // Handle Postgres Uniqueness Constraint
      if (error?.code === '23505') {
         setSaveError("Ya existe una ruta registrada con este Origen y Destino.");
      } 
      // Handle Postgres Check Constraint
      else if (error?.code === '23514') {
          const sqlFix = `create table if not exists rutas (
  id uuid default gen_random_uuid() primary key,
  origen text not null,
  destino text not null,
  distancia_km integer check (distancia_km > 0),
  tiempo_estimado_horas numeric check (tiempo_estimado_horas > 0),
  costo_base numeric check (costo_base >= 0),
  estado text check (estado in ('activa', 'inactiva')),
  created_at timestamp with time zone default now(),
  unique(origen, destino)
);`;
          setSaveError(
             <div className="flex flex-col gap-2 w-full text-xs">
                <div>Error de validación en base de datos. Asegúrate que la tabla exista:</div>
                <div className="relative group">
                    <pre className="bg-slate-950 text-slate-50 p-2 rounded overflow-x-auto font-mono">
                        {sqlFix}
                    </pre>
                    <Button 
                        type="button"
                        size="icon"
                        variant="secondary"
                        className="absolute top-1 right-1 h-5 w-5"
                        onClick={() => navigator.clipboard.writeText(sqlFix)}
                    >
                        <Copy className="h-3 w-3" />
                    </Button>
                </div>
             </div>
          );
      } else {
         setSaveError(msg);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteRoute(deleteId);
      setDeleteId(null);
      fetchRoutes();
    } catch (error) {
      // Fallback for mock mode
      setRoutes(prev => prev.filter(r => r.id !== deleteId));
      setDeleteId(null);
    }
  };

  // --- UTILS ---
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  };

  // Helper to strip department for display (e.g., "Medellín - Antioquia" -> "Medellín")
  const formatCityName = (fullCityName: string) => {
    if (!fullCityName) return "";
    return fullCityName.split(" - ")[0];
  };

  // --- RENDER HELPERS ---
  const filteredRoutes = routes.filter(route => {
    const matchesSearch = 
      route.origen.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.destino.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || route.estado === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const paginatedRoutes = filteredRoutes.slice(
      (currentPage - 1) * ITEMS_PER_PAGE, 
      currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Rutas</h2>
          <p className="text-muted-foreground mt-1">
            Administración de trayectos, costos y tiempos estimados.
          </p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="mr-2 h-4 w-4" /> Nueva Ruta
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center justify-between bg-card p-4 rounded-lg border shadow-sm">
        <div className="flex w-full sm:w-auto items-center gap-2 relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar ciudad..."
            className="flex h-10 w-full sm:w-[300px] rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="relative w-full sm:w-48">
            <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
            <select 
            className="h-10 w-full appearance-none rounded-md border border-input bg-background pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer hover:bg-muted/50"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            >
            <option value="all">Todas las rutas</option>
            <option value="activa">Activas</option>
            <option value="inactiva">Inactivas</option>
            </select>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border bg-card shadow-sm flex flex-col">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Trayecto</TableHead>
              <TableHead>Distancia</TableHead>
              <TableHead>Tiempo Est.</TableHead>
              <TableHead>Costo Base</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
               <TableRow>
                 <TableCell colSpan={6} className="h-32 text-center">
                   <div className="flex flex-col justify-center items-center gap-2">
                     <Loader2 className="h-8 w-8 animate-spin text-primary" />
                     <span className="text-sm text-muted-foreground">Cargando rutas...</span>
                   </div>
                 </TableCell>
               </TableRow>
            ) : paginatedRoutes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                        <Map className="h-8 w-8 opacity-20" />
                        <p>No se encontraron rutas.</p>
                    </div>
                </TableCell>
              </TableRow>
            ) : (
                paginatedRoutes.map((route) => (
                <TableRow key={route.id} className="group">
                  <TableCell>
                    <div className="flex items-center gap-2 font-medium">
                        <span className="text-foreground" title={route.origen}>
                            {formatCityName(route.origen)}
                        </span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground" title={route.destino}>
                            {formatCityName(route.destino)}
                        </span>
                    </div>
                  </TableCell>
                  <TableCell>{route.distancia_km} km</TableCell>
                  <TableCell>{route.tiempo_estimado_horas} hrs</TableCell>
                  <TableCell className="font-mono text-muted-foreground">
                    {formatCurrency(route.costo_base)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={route.estado === 'activa' ? 'success' : 'neutral'}>
                      {route.estado === 'activa' ? 'Activa' : 'Inactiva'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => handleOpenModal(route)}
                        >
                            <Pencil className="h-4 w-4 text-muted-foreground hover:text-primary" />
                        </Button>
                        <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setDeleteId(route.id)}
                        >
                            <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                        </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* CREATE / EDIT MODAL */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingRoute ? "Editar Ruta" : "Nueva Ruta"}</DialogTitle>
            <DialogDescription>
              Configura los detalles del trayecto logístico.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
            
            {saveError && (
              <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <div>{saveError}</div>
              </div>
            )}
            
            <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                   <label className="text-sm font-medium">Origen</label>
                   <Controller
                      control={control}
                      name="origen"
                      render={({ field }) => (
                        <CitySelect 
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="Seleccionar origen..."
                          error={errors.origen?.message}
                        />
                      )}
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium">Destino</label>
                   <Controller
                      control={control}
                      name="destino"
                      render={({ field }) => (
                        <CitySelect 
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="Seleccionar destino..."
                          error={errors.destino?.message}
                        />
                      )}
                   />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <label className="text-sm font-medium">Distancia (km)</label>
                   <input 
                     type="number"
                     step="0.1"
                     {...register("distancia_km", { valueAsNumber: true })}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
                   />
                   {errors.distancia_km && <span className="text-xs text-destructive">{errors.distancia_km.message}</span>}
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium">Tiempo (Horas)</label>
                   <input 
                     type="number"
                     step="0.1"
                     {...register("tiempo_estimado_horas", { valueAsNumber: true })}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
                   />
                   {errors.tiempo_estimado_horas && <span className="text-xs text-destructive">{errors.tiempo_estimado_horas.message}</span>}
                </div>
            </div>

            <div className="space-y-2">
               <label className="text-sm font-medium">Costo Base (COP)</label>
               <input 
                 type="number"
                 step="1000"
                 {...register("costo_base", { valueAsNumber: true })}
                 className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
               />
               {errors.costo_base && <span className="text-xs text-destructive">{errors.costo_base.message}</span>}
            </div>

            <div className="space-y-2">
               <label className="text-sm font-medium">Estado</label>
               <select 
                 {...register("estado")}
                 className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
               >
                 <option value="activa">Activa</option>
                 <option value="inactiva">Inactiva</option>
               </select>
            </div>

            <DialogFooter className="mt-4">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                <Button type="submit" disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {editingRoute ? 'Actualizar' : 'Guardar'}
                </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRMATION */}
      <Dialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" /> Eliminar Ruta
            </DialogTitle>
            <DialogDescription>
              ¿Estás seguro? Esta acción no se puede deshacer y podría afectar historial de envíos.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
             <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancelar</Button>
             <Button variant="destructive" onClick={handleDelete}>Eliminar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
