<<<<<<< HEAD
=======

>>>>>>> 9512943437e087233e544770178480df0f8c6177
"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
// ... imports continue exactly as before but with "use client" at top
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
<<<<<<< HEAD
import { DocumentManager } from "../../../components/registry/DocumentManager";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
=======
import { 
  Plus, 
  Search, 
  Pencil, 
  Trash2, 
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  Loader2,
  FileSpreadsheet,
  AlertTriangle,
  Eye,
  ChevronLeft,
  ChevronRight,
  Filter,
  Check,
  AlertCircle,
  Copy,
<<<<<<< HEAD
  CheckCircle2,
  FileText,
  User,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
=======
  CheckCircle2
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
>>>>>>> 9512943437e087233e544770178480df0f8c6177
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
<<<<<<< HEAD
import {
  getDrivers,
  createDriver,
  updateDriver,
  deleteDriver,
=======
import { 
  getDrivers, 
  createDriver, 
  updateDriver, 
  deleteDriver 
>>>>>>> 9512943437e087233e544770178480df0f8c6177
} from "../../../lib/services/drivers";
import { Driver, DriverFormData } from "../../../types/driver";
import { mockDrivers } from "../../../data/mock-drivers";

// --- VALIDATION SCHEMA ---
const driverSchema = z.object({
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  cedula: z.string().min(5, "La cédula es requerida"),
  telefono: z.string().min(8, "Teléfono inválido"),
  licencia: z.string().min(3, "Licencia requerida"),
  categoria_licencia: z.string().min(1, "Categoría requerida"),
<<<<<<< HEAD
  vencimiento_licencia: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida"),
  estado: z.enum(["activo", "inactivo", "en_ruta", "mantenimiento"]),
=======
  vencimiento_licencia: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida"),
  estado: z.enum(["activo", "inactivo", "en_ruta", "mantenimiento"])
>>>>>>> 9512943437e087233e544770178480df0f8c6177
});

export default function DriversPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [isLoading, setIsLoading] = useState(true);
<<<<<<< HEAD

  // Filtering & Pagination State
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "activo" | "inactivo" | "en_ruta" | "mantenimiento"
  >("all");
=======
  
  // Filtering & Pagination State
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<'all' | 'activo' | 'inactivo' | 'en_ruta' | 'mantenimiento'>('all');
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 7;

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);
  const [isViewOnly, setIsViewOnly] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
<<<<<<< HEAD
  const [saveError, setSaveError] = useState<string | React.ReactNode | null>(
    null,
  );

  // Delete Confirmation State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"info" | "docs">("info");

  // Form Setup
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<DriverFormData>({
    resolver: zodResolver(driverSchema),
    defaultValues: {
      estado: "activo",
    },
=======
  const [saveError, setSaveError] = useState<string | React.ReactNode | null>(null);

  // Delete Confirmation State
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Form Setup
  const { 
    register, 
    handleSubmit, 
    reset, 
    setValue,
    formState: { errors } 
  } = useForm<DriverFormData>({
    resolver: zodResolver(driverSchema),
    defaultValues: {
      estado: 'activo'
    }
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  });

  // --- FETCH DATA ---
  const fetchDrivers = async () => {
    setIsLoading(true);
    try {
      const data = await getDrivers();
      setDrivers(data);
    } catch (error) {
      console.log("Using demo data (Backend unreachable or table missing)");
      // Fallback to mock data if DB fails or table doesn't exist yet
      setDrivers(mockDrivers);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // --- HANDLERS ---
  const handleOpenModal = (driver?: Driver, viewOnly: boolean = false) => {
<<<<<<< HEAD
    setActiveTab("info"); // Reset to the main tab
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    setIsViewOnly(viewOnly);
    setSaveError(null);
    if (driver) {
      setEditingDriver(driver);
      // Fill form with driver data
      setValue("nombre", driver.nombre);
      setValue("cedula", driver.cedula);
      setValue("telefono", driver.telefono);
      setValue("licencia", driver.licencia);
      setValue("categoria_licencia", driver.categoria_licencia);
      setValue("vencimiento_licencia", driver.vencimiento_licencia);
      setValue("estado", driver.estado);
    } else {
      setEditingDriver(null);
<<<<<<< HEAD
      reset({ estado: "activo" }); // Clear form
=======
      reset({ estado: 'activo' }); // Clear form
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    }
    setIsModalOpen(true);
  };

  const onSubmit = async (data: DriverFormData) => {
    if (isViewOnly) {
<<<<<<< HEAD
      setIsModalOpen(false);
      return;
=======
        setIsModalOpen(false);
        return;
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    }

    setIsSaving(true);
    setSaveError(null);

    try {
      // Attempt to save to backend
      if (editingDriver) {
        await updateDriver(editingDriver.id, data);
      } else {
        await createDriver(data);
      }
<<<<<<< HEAD

      // If successful, reload from backend
      await fetchDrivers();
      setIsModalOpen(false);
=======
      
      // If successful, reload from backend
      await fetchDrivers();
      setIsModalOpen(false);
      
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    } catch (error: any) {
      console.error("Submit Error:", error);

      // 1. Extract a human-readable string from the error object
      let msg = "Ocurrió un error al guardar";
<<<<<<< HEAD

      if (typeof error === "string") {
        msg = error;
      } else if (error?.message) {
        msg =
          typeof error.message === "string"
            ? error.message
            : JSON.stringify(error.message);
      } else if (error?.details) {
        msg = error.details;
=======
      
      if (typeof error === 'string') {
          msg = error;
      } else if (error?.message) {
          msg = typeof error.message === 'string' ? error.message : JSON.stringify(error.message);
      } else if (error?.details) {
          msg = error.details;
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      }

      // 2. Handle Specific Database Constraints (Code 23514: Check Violation)
      // This explicitly handles the case where the DB setup is missing enum values in the check constraint
<<<<<<< HEAD
      if (error?.code === "23514") {
        const sqlFix = `ALTER TABLE conductores DROP CONSTRAINT IF EXISTS conductores_estado_check;
ALTER TABLE conductores ADD CONSTRAINT conductores_estado_check
CHECK (estado IN ('activo', 'inactivo', 'en_ruta', 'mantenimiento'));`;

        setSaveError(
          <div className="flex flex-col gap-2 w-full">
            <div className="font-semibold text-sm">
              Error de Configuración de Base de Datos
            </div>
            <div className="text-xs">
              Tu base de datos rechaza el estado{" "}
              <strong>"{data.estado}"</strong>. Esto ocurre porque la
              restricción (Check Constraint) actual solo permite 'activo' o
              'inactivo'.
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Para solucionar esto, ejecuta el siguiente SQL en el Editor SQL de
              Supabase:
            </div>
            <div className="relative group mt-1">
              <pre className="w-full overflow-x-auto rounded bg-slate-950 p-3 text-xs text-slate-50 font-mono whitespace-pre-wrap border border-slate-800">
                {sqlFix}
              </pre>
              <Button
                type="button"
                size="icon"
                variant="secondary"
                className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => {
                  navigator.clipboard.writeText(sqlFix);
                  alert("Código SQL copiado al portapapeles");
                }}
                title="Copiar SQL"
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>,
        );
      } else {
        // Generic error display
        setSaveError(msg);
=======
      if (error?.code === '23514') {
          const sqlFix = `ALTER TABLE conductores DROP CONSTRAINT IF EXISTS conductores_estado_check;
ALTER TABLE conductores ADD CONSTRAINT conductores_estado_check 
CHECK (estado IN ('activo', 'inactivo', 'en_ruta', 'mantenimiento'));`;

          setSaveError(
            <div className="flex flex-col gap-2 w-full">
                <div className="font-semibold text-sm">Error de Configuración de Base de Datos</div>
                <div className="text-xs">
                    Tu base de datos rechaza el estado <strong>"{data.estado}"</strong>. 
                    Esto ocurre porque la restricción (Check Constraint) actual solo permite 'activo' o 'inactivo'.
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                    Para solucionar esto, ejecuta el siguiente SQL en el Editor SQL de Supabase:
                </div>
                <div className="relative group mt-1">
                    <pre className="w-full overflow-x-auto rounded bg-slate-950 p-3 text-xs text-slate-50 font-mono whitespace-pre-wrap border border-slate-800">
                        {sqlFix}
                    </pre>
                    <Button 
                        type="button"
                        size="icon"
                        variant="secondary"
                        className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => {
                            navigator.clipboard.writeText(sqlFix);
                            alert("Código SQL copiado al portapapeles");
                        }}
                        title="Copiar SQL"
                    >
                        <Copy className="h-3 w-3" />
                    </Button>
                </div>
            </div>
          );
      } else {
         // Generic error display
         setSaveError(msg);
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteDriver(deleteId);
      setDeleteId(null);
      fetchDrivers();
    } catch (error) {
      console.log("Simulating local delete (Backend unreachable)");
      // Simulate delete locally if using mocks
<<<<<<< HEAD
      setDrivers((prev) => prev.filter((d) => d.id !== deleteId));
=======
      setDrivers(prev => prev.filter(d => d.id !== deleteId));
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      setDeleteId(null);
    }
  };

  // --- FILTERING & PAGINATION LOGIC ---
<<<<<<< HEAD
  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.cedula.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.licencia.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || driver.estado === statusFilter;
=======
  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch = 
      driver.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.cedula.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.licencia.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || driver.estado === statusFilter;
>>>>>>> 9512943437e087233e544770178480df0f8c6177

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredDrivers.length / ITEMS_PER_PAGE);
  const paginatedDrivers = filteredDrivers.slice(
<<<<<<< HEAD
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
=======
      (currentPage - 1) * ITEMS_PER_PAGE, 
      currentPage * ITEMS_PER_PAGE
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Conductores</h2>
          <p className="text-muted-foreground mt-1">
            Gestión de la flota de conductores y licencias.
          </p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="mr-2 h-4 w-4" /> Nuevo Conductor
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center justify-between bg-card p-4 rounded-lg border shadow-sm">
        <div className="flex w-full sm:w-auto items-center gap-2 relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por nombre, cédula..."
            className="flex h-10 w-full sm:w-[300px] rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
<<<<<<< HEAD

        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-48">
            <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
            <select
              className="h-10 w-full appearance-none rounded-md border border-input bg-background pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer hover:bg-muted/50 transition-colors"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="all">Todos los estados</option>
              <option value="activo">Disponibles</option>
              <option value="en_ruta">En Ruta</option>
              <option value="mantenimiento">En Mantenimiento</option>
              <option value="inactivo">Inactivos</option>
            </select>
          </div>

          <Button variant="outline" size="icon" title="Exportar">
            <FileSpreadsheet className="h-4 w-4" />
          </Button>
=======
        
        <div className="flex gap-2 w-full sm:w-auto">
           <div className="relative w-full sm:w-48">
              <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              <select 
                className="h-10 w-full appearance-none rounded-md border border-input bg-background pl-9 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer hover:bg-muted/50 transition-colors"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
              >
                <option value="all">Todos los estados</option>
                <option value="activo">Disponibles</option>
                <option value="en_ruta">En Ruta</option>
                <option value="mantenimiento">En Mantenimiento</option>
                <option value="inactivo">Inactivos</option>
              </select>
           </div>
           
           <Button variant="outline" size="icon" title="Exportar">
             <FileSpreadsheet className="h-4 w-4" />
           </Button>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border bg-card shadow-sm flex flex-col">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Cédula / Licencia</TableHead>
              <TableHead className="hidden md:table-cell">Teléfono</TableHead>
              <TableHead>Vencimiento Lic.</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
<<<<<<< HEAD
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col justify-center items-center gap-2">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">
                      Cargando conductores...
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ) : paginatedDrivers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-32 text-center text-muted-foreground"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Search className="h-8 w-8 opacity-20" />
                    <p>
                      No se encontraron conductores con los filtros actuales.
                    </p>
                    {searchTerm && (
                      <Button
                        variant="link"
                        onClick={() => {
                          setSearchTerm("");
                          setStatusFilter("all");
                        }}
                      >
                        Limpiar filtros
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginatedDrivers.map((driver) => {
                const isExpired =
                  new Date(driver.vencimiento_licencia) < new Date();
                return (
                  <TableRow key={driver.id} className="group">
                    <TableCell className="font-medium">
                      <div className="flex flex-col">
                        <span className="text-sm">{driver.nombre}</span>
                        <span className="text-xs text-muted-foreground md:hidden">
                          {driver.cedula}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded w-fit text-foreground hidden md:inline-block">
                          {driver.cedula}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Lic:{" "}
                          <span className="font-medium">{driver.licencia}</span>{" "}
                          ({driver.categoria_licencia})
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                      {driver.telefono}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm ${isExpired ? "text-destructive font-semibold" : "text-muted-foreground"}`}
                        >
                          {driver.vencimiento_licencia}
                        </span>
                        {isExpired && (
                          <span title="Licencia Vencida">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          driver.estado === "activo"
                            ? "success"
                            : driver.estado === "en_ruta"
                              ? "info"
                              : driver.estado === "mantenimiento"
                                ? "warning"
                                : "neutral"
                        }
                      >
                        {driver.estado === "activo"
                          ? "Disponible"
                          : driver.estado === "en_ruta"
                            ? "En Ruta"
                            : driver.estado === "mantenimiento"
                              ? "Taller"
                              : "Inactivo"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleOpenModal(driver, true)}
                          title="Ver detalles"
                        >
                          <Eye className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleOpenModal(driver, false)}
                          title="Editar"
                        >
                          <Pencil className="h-4 w-4 text-muted-foreground hover:text-primary" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setDeleteId(driver.id)}
                          title="Eliminar"
                        >
                          <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>

        {/* Pagination Controls */}
        {!isLoading && filteredDrivers.length > 0 && (
          <div className="border-t p-4 flex items-center justify-between bg-muted/20">
            <span className="text-xs text-muted-foreground">
              Mostrando {(currentPage - 1) * ITEMS_PER_PAGE + 1} a{" "}
              {Math.min(currentPage * ITEMS_PER_PAGE, filteredDrivers.length)}{" "}
              de {filteredDrivers.length} conductores
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center justify-center px-2 text-sm font-medium">
                Página {currentPage} de {totalPages}
              </div>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
=======
               <TableRow>
                 <TableCell colSpan={6} className="h-32 text-center">
                   <div className="flex flex-col justify-center items-center gap-2">
                     <Loader2 className="h-8 w-8 animate-spin text-primary" />
                     <span className="text-sm text-muted-foreground">Cargando conductores...</span>
                   </div>
                 </TableCell>
               </TableRow>
            ) : paginatedDrivers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                        <Search className="h-8 w-8 opacity-20" />
                        <p>No se encontraron conductores con los filtros actuales.</p>
                        {searchTerm && (
                            <Button variant="link" onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}>
                                Limpiar filtros
                            </Button>
                        )}
                    </div>
                </TableCell>
              </TableRow>
            ) : (
                paginatedDrivers.map((driver) => {
                const isExpired = new Date(driver.vencimiento_licencia) < new Date();
                return (
                <TableRow key={driver.id} className="group">
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                        <span className="text-sm">{driver.nombre}</span>
                        <span className="text-xs text-muted-foreground md:hidden">{driver.cedula}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                        <span className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded w-fit text-foreground hidden md:inline-block">
                            {driver.cedula}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            Lic: <span className="font-medium">{driver.licencia}</span> ({driver.categoria_licencia})
                        </span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                      {driver.telefono}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <span className={`text-sm ${isExpired ? "text-destructive font-semibold" : "text-muted-foreground"}`}>
                        {driver.vencimiento_licencia}
                        </span>
                        {isExpired && (
                             <span title="Licencia Vencida">
                                <AlertTriangle className="h-4 w-4 text-destructive" />
                            </span>
                        )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                        driver.estado === 'activo' ? 'success' : 
                        driver.estado === 'en_ruta' ? 'info' :
                        driver.estado === 'mantenimiento' ? 'warning' :
                        'neutral'
                    }>
                      {driver.estado === 'activo' ? 'Disponible' : 
                       driver.estado === 'en_ruta' ? 'En Ruta' :
                       driver.estado === 'mantenimiento' ? 'Taller' :
                       'Inactivo'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => handleOpenModal(driver, true)}
                            title="Ver detalles"
                        >
                            <Eye className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                        </Button>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => handleOpenModal(driver, false)}
                            title="Editar"
                        >
                            <Pencil className="h-4 w-4 text-muted-foreground hover:text-primary" />
                        </Button>
                        <Button 
                            variant="ghost" 
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setDeleteId(driver.id)}
                            title="Eliminar"
                        >
                            <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                        </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )})
            )}
          </TableBody>
        </Table>
        
        {/* Pagination Controls */}
        {!isLoading && filteredDrivers.length > 0 && (
            <div className="border-t p-4 flex items-center justify-between bg-muted/20">
                <span className="text-xs text-muted-foreground">
                    Mostrando {((currentPage - 1) * ITEMS_PER_PAGE) + 1} a {Math.min(currentPage * ITEMS_PER_PAGE, filteredDrivers.length)} de {filteredDrivers.length} conductores
                </span>
                <div className="flex gap-2">
                    <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center justify-center px-2 text-sm font-medium">
                        Página {currentPage} de {totalPages}
                    </div>
                    <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        )}
      </div>

      {/* CREATE / EDIT / VIEW MODAL */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
<<<<<<< HEAD
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {isViewOnly
                ? "Detalles del Conductor"
                : editingDriver
                  ? "Editar Conductor"
                  : "Nuevo Conductor"}
            </DialogTitle>
            <DialogDescription>
              {isViewOnly
                ? "Información completa y documentos asociados registrados en el sistema."
                : "Ingresa la información personal y de licencia del conductor."}
            </DialogDescription>
          </DialogHeader>

          {/* TABS */}
          <div className="border-b">
            <nav className="-mb-px flex space-x-6 px-1">
              <button
                type="button"
                onClick={() => setActiveTab("info")}
                className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm ${activeTab === "info" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                <User className="inline-block mr-2 h-4 w-4" />
                Información General
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("docs")}
                disabled={!editingDriver}
                className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm ${activeTab === "docs" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"} disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <FileText className="inline-block mr-2 h-4 w-4" />
                Documentos
              </button>
            </nav>
          </div>

          {activeTab === "info" && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
              {saveError && (
                <div className="bg-destructive/10 text-destructive text-sm p-4 rounded-md flex items-start gap-3 border border-destructive/20">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <div className="flex-1">{saveError}</div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">
                  Nombre Completo
                </label>
                <input
                  {...register("nombre")}
                  disabled={isViewOnly}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Ej. Juan Pérez"
                />
                {errors.nombre && (
                  <span className="text-xs text-destructive">
                    {errors.nombre.message}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">
                    Cédula
                  </label>
                  <input
                    {...register("cedula")}
                    disabled={isViewOnly}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="ID Único"
                  />
                  {errors.cedula && (
                    <span className="text-xs text-destructive">
                      {errors.cedula.message}
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">
                    Teléfono
                  </label>
                  <input
                    {...register("telefono")}
                    disabled={isViewOnly}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="+57 300..."
                  />
                  {errors.telefono && (
                    <span className="text-xs text-destructive">
                      {errors.telefono.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">
                    No. Licencia
                  </label>
                  <input
                    {...register("licencia")}
                    disabled={isViewOnly}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  {errors.licencia && (
                    <span className="text-xs text-destructive">
                      {errors.licencia.message}
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">
                    Categoría
                  </label>
                  <input
                    {...register("categoria_licencia")}
                    disabled={isViewOnly}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Ej. C2"
                  />
                  {errors.categoria_licencia && (
                    <span className="text-xs text-destructive">
                      {errors.categoria_licencia.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">
                    Vencimiento Licencia
                  </label>
                  <input
                    type="date"
                    {...register("vencimiento_licencia")}
                    disabled={isViewOnly}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  {errors.vencimiento_licencia && (
                    <span className="text-xs text-destructive">
                      {errors.vencimiento_licencia.message}
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none">
                    Estado
                  </label>
                  <select
                    {...register("estado")}
                    disabled={isViewOnly}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="activo">Disponible</option>
                    <option value="en_ruta">En Ruta</option>
                    <option value="mantenimiento">En Mantenimiento</option>
                    <option value="inactivo">Inactivo</option>
                  </select>
                </div>
              </div>

              <DialogFooter className="mt-6 pt-4 border-t">
                {isViewOnly ? (
                  <Button type="button" onClick={() => setIsModalOpen(false)}>
                    Cerrar
                  </Button>
                ) : (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsModalOpen(false)}
                    >
                      Cancelar
                    </Button>
                    <Button type="submit" disabled={isSaving}>
                      {isSaving && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {editingDriver ? "Actualizar" : "Guardar"}
                    </Button>
                  </>
                )}
              </DialogFooter>
            </form>
          )}

          {activeTab === "docs" && editingDriver && (
            <div className="py-4">
              <DocumentManager
                entityId={editingDriver.id}
                entityType="conductor"
              />
              <DialogFooter className="mt-6 pt-4 border-t">
                <Button type="button" onClick={() => setIsModalOpen(false)}>
                  Cerrar
                </Button>
              </DialogFooter>
            </div>
          )}
=======
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
                {isViewOnly ? "Detalles del Conductor" : editingDriver ? "Editar Conductor" : "Nuevo Conductor"}
            </DialogTitle>
            <DialogDescription>
              {isViewOnly 
                ? "Información completa registrada en el sistema." 
                : "Ingresa la información personal y de licencia del conductor."}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
            
            {saveError && (
              <div className="bg-destructive/10 text-destructive text-sm p-4 rounded-md flex items-start gap-3 border border-destructive/20">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="flex-1">
                  {saveError}
                </div>
              </div>
            )}
            
            <div className="space-y-2">
               <label className="text-sm font-medium leading-none">Nombre Completo</label>
               <input 
                 {...register("nombre")}
                 disabled={isViewOnly}
                 className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                 placeholder="Ej. Juan Pérez"
               />
               {errors.nombre && <span className="text-xs text-destructive">{errors.nombre.message}</span>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <label className="text-sm font-medium leading-none">Cédula</label>
                   <input 
                     {...register("cedula")}
                     disabled={isViewOnly}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                     placeholder="ID Único"
                   />
                   {errors.cedula && <span className="text-xs text-destructive">{errors.cedula.message}</span>}
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium leading-none">Teléfono</label>
                   <input 
                     {...register("telefono")}
                     disabled={isViewOnly}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                     placeholder="+57 300..."
                   />
                   {errors.telefono && <span className="text-xs text-destructive">{errors.telefono.message}</span>}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <label className="text-sm font-medium leading-none">No. Licencia</label>
                   <input 
                     {...register("licencia")}
                     disabled={isViewOnly}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                   />
                   {errors.licencia && <span className="text-xs text-destructive">{errors.licencia.message}</span>}
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium leading-none">Categoría</label>
                   <input 
                     {...register("categoria_licencia")}
                     disabled={isViewOnly}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                     placeholder="Ej. C2"
                   />
                   {errors.categoria_licencia && <span className="text-xs text-destructive">{errors.categoria_licencia.message}</span>}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                   <label className="text-sm font-medium leading-none">Vencimiento Licencia</label>
                   <input 
                     type="date"
                     {...register("vencimiento_licencia")}
                     disabled={isViewOnly}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                   />
                   {errors.vencimiento_licencia && <span className="text-xs text-destructive">{errors.vencimiento_licencia.message}</span>}
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-medium leading-none">Estado</label>
                   <select 
                     {...register("estado")}
                     disabled={isViewOnly}
                     className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                   >
                     <option value="activo">Disponible</option>
                     <option value="en_ruta">En Ruta</option>
                     <option value="mantenimiento">En Mantenimiento</option>
                     <option value="inactivo">Inactivo</option>
                   </select>
                </div>
            </div>

            <DialogFooter className="mt-6">
                {isViewOnly ? (
                    <Button type="button" onClick={() => setIsModalOpen(false)}>Cerrar</Button>
                ) : (
                    <>
                        <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                        <Button type="submit" disabled={isSaving}>
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {editingDriver ? 'Actualizar' : 'Guardar'}
                        </Button>
                    </>
                )}
            </DialogFooter>
          </form>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRMATION DIALOG */}
<<<<<<< HEAD
      <Dialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" /> Eliminar Conductor
            </DialogTitle>
            <DialogDescription className="pt-2">
              ¿Estás seguro que deseas eliminar este conductor? Esta acción no
              se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="ghost" onClick={() => setDeleteId(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
=======
      <Dialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" /> Eliminar Conductor
            </DialogTitle>
            <DialogDescription className="pt-2">
              ¿Estás seguro que deseas eliminar este conductor? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
             <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancelar</Button>
             <Button variant="destructive" onClick={handleDelete}>Eliminar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

>>>>>>> 9512943437e087233e544770178480df0f8c6177
    </div>
  );
}
