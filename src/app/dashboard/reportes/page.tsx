<<<<<<< HEAD
"use client";
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177

import React, { useState, useEffect } from "react";
import { createClient } from "../../../lib/supabase";
import { 
  FileDown, 
  Filter, 
  Calendar, 
  Search, 
  Users, 
  Map, 
  Loader2, 
  FileText 
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "../../../components/ui/table";

// --- TYPES ---
interface DriverReportRow {
  id: string;
  nombre: string;
  cedula: string;
  telefono: string;
  licencia: string;
  estado: string;
  created_at: string;
}

interface RouteReportRow {
  id: string;
  numero_manifiesto: string;
  fecha: string;
  origen: string;
  destino: string;
  conductor: string;
  vehiculo: string;
  estado: string;
  valor_flete: number;
}

// --- CSV HELPER ---
const downloadCSV = (data: any[], filename: string) => {
  if (!data.length) return;

  // 1. Get Headers
  const headers = Object.keys(data[0]);
  
  // 2. Define Delimiter (Semicolon ; is better for Excel in Spanish/LatAm regions)
  const delimiter = ';';

  // 3. Construct CSV String
  const csvContent = [
    headers.join(delimiter), // Header Row
    ...data.map(row => headers.map(fieldName => {
      let val = row[fieldName];
      
      // Null/Undefined check
      if (val === null || val === undefined) {
          val = '';
      }
      
      // Convert to string
      val = String(val);
      
      // Clean breaks and escape quotes
      val = val.replace(/\r?\n/g, " "); // Remove line breaks inside fields
      val = val.replace(/"/g, '""');    // Double quote escape
      
      return `"${val}"`; // Wrap in quotes
    }).join(delimiter))
  ].join('\r\n');

  // 4. Download with BOM for UTF-8
  const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<'drivers' | 'routes'>('drivers');
  const [isLoading, setIsLoading] = useState(false);
  
  // Data State
  const [driversData, setDriversData] = useState<DriverReportRow[]>([]);
  const [routesData, setRoutesData] = useState<RouteReportRow[]>([]);
  
  // Filters
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // --- FETCHING LOGIC ---
  const fetchData = async () => {
    setIsLoading(true);
    const supabase = createClient();
    
    try {
      if (activeTab === 'drivers') {
        let query = supabase
          .from('conductores')
          .select('id, nombre, cedula, telefono, licencia, estado, created_at')
          .order('created_at', { ascending: false });

        // Apply Date Filters
        if (startDate) query = query.gte('created_at', `${startDate}T00:00:00`);
        if (endDate) query = query.lte('created_at', `${endDate}T23:59:59`);

        const { data, error } = await query;
        if (error) throw error;
        setDriversData(data || []);

      } else {
        // REPORT 2: RUTAS (Operaciones / Manifiestos)
        // Usamos Manifiestos porque 'rutas' es estático. 
        // Manifiestos tiene la fecha, el conductor y la ruta ejecutada.
        
        let query = supabase
          .from('manifiestos')
          .select('*')
          .order('fecha_emision', { ascending: false });

        if (startDate) query = query.gte('fecha_emision', startDate);
        if (endDate) query = query.lte('fecha_emision', endDate);
        if (statusFilter !== 'all') query = query.eq('estado', statusFilter);

        const { data: manifests, error: manError } = await query;
        if (manError) throw manError;

        if (!manifests || manifests.length === 0) {
            setRoutesData([]);
            setIsLoading(false);
            return;
        }

        // Manual Joins for performance and safety (avoiding recursive join issues)
        // 1. Get unique IDs
<<<<<<< HEAD
        const driverIds = Array.from(new Set(manifests.map((m: any) => m.conductor_id)));
        const routeIds = Array.from(new Set(manifests.map((m: any) => m.ruta_id)));
        const vehicleIds = Array.from(new Set(manifests.map((m: any) => m.vehiculo_id)));
=======
        const driverIds = [...new Set(manifests.map((m: any) => m.conductor_id))];
        const routeIds = [...new Set(manifests.map((m: any) => m.ruta_id))];
        const vehicleIds = [...new Set(manifests.map((m: any) => m.vehiculo_id))];
>>>>>>> 9512943437e087233e544770178480df0f8c6177

        // 2. Fetch related data
        const [driversRes, routesRes, vehiclesRes] = await Promise.all([
            supabase.from('conductores').select('id, nombre').in('id', driverIds),
            supabase.from('rutas').select('id, origen, destino').in('id', routeIds),
            supabase.from('vehiculos').select('id, placa').in('id', vehicleIds)
        ]);

        // 3. Map data
        const mappedData: RouteReportRow[] = manifests.map((m: any) => {
            const driver = driversRes.data?.find(d => d.id === m.conductor_id);
            const route = routesRes.data?.find(r => r.id === m.ruta_id);
            const vehicle = vehiclesRes.data?.find(v => v.id === m.vehiculo_id);

            return {
                id: m.id,
                numero_manifiesto: m.numero_manifiesto,
                fecha: m.fecha_emision,
                origen: route ? route.origen : 'Desconocido',
                destino: route ? route.destino : 'Desconocido',
                conductor: driver ? driver.nombre : 'Sin Asignar',
                vehiculo: vehicle ? vehicle.placa : 'Sin Asignar',
                estado: m.estado,
                valor_flete: m.valor_flete || 0
            };
        });

        setRoutesData(mappedData);
      }
    } catch (error) {
      console.error("Error fetching report:", error);
      // Fallback empty to prevent crash
      setDriversData([]);
      setRoutesData([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-fetch on tab change
  useEffect(() => {
    fetchData();
  }, [activeTab]);

  // --- HANDLERS ---
  const handleExport = () => {
    if (activeTab === 'drivers') {
        downloadCSV(driversData, `conductores_Carga360_${new Date().toISOString().split('T')[0]}.csv`);
    } else {
        downloadCSV(routesData, `rutas_operaciones_Carga360_${new Date().toISOString().split('T')[0]}.csv`);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Reportes y Exportación</h2>
          <p className="text-muted-foreground mt-1">Genera informes detallados de operación y personal.</p>
        </div>
        <Button onClick={handleExport} className="gap-2 shadow-lg shadow-primary/20">
          <FileDown className="h-4 w-4" /> Exportar CSV
        </Button>
      </div>

      {/* Controls Container */}
      <div className="bg-card rounded-xl border border-border shadow-sm p-4 space-y-4">
        
        {/* Tabs */}
        <div className="flex p-1 bg-muted/50 rounded-lg w-fit border border-border">
            <button
                onClick={() => setActiveTab('drivers')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                    activeTab === 'drivers' 
                    ? "bg-background text-primary shadow-sm" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
            >
                <Users className="h-4 w-4" /> Reporte de Conductores
            </button>
            <button
                onClick={() => setActiveTab('routes')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
                    activeTab === 'routes' 
                    ? "bg-background text-primary shadow-sm" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
            >
                <Map className="h-4 w-4" /> Reporte de Rutas
            </button>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-end border-t border-border pt-4">
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground">Fecha Inicial</label>
                    <div className="relative">
                        <Calendar className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input 
                            type="date" 
                            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 pl-9 text-sm shadow-sm transition-colors text-foreground"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground">Fecha Final</label>
                    <div className="relative">
                        <Calendar className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input 
                            type="date" 
                            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 pl-9 text-sm shadow-sm transition-colors text-foreground"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {activeTab === 'routes' && (
                <div className="space-y-1 w-full md:w-48">
                    <label className="text-xs font-semibold text-muted-foreground">Estado Operación</label>
                    <select 
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors text-foreground"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">Todos</option>
                        <option value="borrador">Borrador</option>
                        <option value="emitido">Emitido</option>
                        <option value="en_transito">En Tránsito</option>
                        <option value="cumplido">Cumplido</option>
                    </select>
                </div>
            )}

            <Button 
                variant="secondary" 
                onClick={fetchData} 
                disabled={isLoading}
                className="w-full md:w-auto"
            >
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Filter className="mr-2 h-4 w-4" />}
                Filtrar Resultados
            </Button>
        </div>
      </div>

      {/* Results Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden min-h-[400px]">
        {activeTab === 'drivers' ? (
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead>Nombre Completo</TableHead>
                        <TableHead>Identificación</TableHead>
                        <TableHead>Contacto</TableHead>
                        <TableHead>Licencia</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Fecha Registro</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                         <TableRow><TableCell colSpan={6} className="h-32 text-center"><Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" /></TableCell></TableRow>
                    ) : driversData.length === 0 ? (
                        <TableRow><TableCell colSpan={6} className="h-32 text-center text-muted-foreground">No hay datos en este rango.</TableCell></TableRow>
                    ) : (
                        driversData.map((driver) => (
                            <TableRow key={driver.id} className="hover:bg-muted/20 transition-colors">
                                <TableCell className="font-medium">{driver.nombre}</TableCell>
                                <TableCell>{driver.cedula}</TableCell>
                                <TableCell>{driver.telefono}</TableCell>
                                <TableCell>{driver.licencia}</TableCell>
                                <TableCell>
                                    <Badge variant={driver.estado === 'activo' ? 'success' : 'neutral'}>
                                        {driver.estado}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-muted-foreground text-xs">
                                    {new Date(driver.created_at).toLocaleDateString()}
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        ) : (
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead>Manifiesto</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Ruta (Origen - Destino)</TableHead>
                        <TableHead>Conductor Asignado</TableHead>
                        <TableHead>Vehículo</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Flete</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                         <TableRow><TableCell colSpan={7} className="h-32 text-center"><Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" /></TableCell></TableRow>
                    ) : routesData.length === 0 ? (
                        <TableRow><TableCell colSpan={7} className="h-32 text-center text-muted-foreground">No se encontraron rutas en este rango.</TableCell></TableRow>
                    ) : (
                        routesData.map((route) => (
                            <TableRow key={route.id} className="hover:bg-muted/20 transition-colors">
                                <TableCell className="font-medium">{route.numero_manifiesto}</TableCell>
                                <TableCell>{route.fecha}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-1 text-xs">
                                        <span className="font-semibold text-foreground">{route.origen.split('-')[0]}</span>
                                        <span className="text-muted-foreground">→</span>
                                        <span className="font-semibold text-foreground">{route.destino.split('-')[0]}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{route.conductor}</TableCell>
                                <TableCell className="font-mono text-xs">{route.vehiculo}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        route.estado === 'cumplido' ? 'success' : 
                                        route.estado === 'en_transito' ? 'info' : 
                                        'neutral'
                                    }>
                                        {route.estado.replace('_', ' ').toUpperCase()}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right font-mono">
                                    ${route.valor_flete.toLocaleString('es-CO')}
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        )}
      </div>
      
      <div className="flex justify-end text-xs text-muted-foreground">
         Mostrando {activeTab === 'drivers' ? driversData.length : routesData.length} registros.
      </div>

    </div>
  );
}
