
"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Fuel, 
  Coins, 
  Plus, 
  Search, 
  Loader2, 
  Trash2,
  TrendingUp,
  Gauge,
  Calendar,
  Truck,
  User,
  DollarSign
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "../../../components/ui/dialog";

// Services
import { getFuelRecords, getExpenses, createFuelRecord, createExpense, deleteFuelRecord, deleteExpense } from "../../../lib/services/costs";
import { getVehicles } from "../../../lib/services/vehicles";
import { getDrivers } from "../../../lib/services/drivers";

// Types
import { FuelRecord, TravelExpense } from "../../../types/costs";
import { Vehicle } from "../../../types/vehicle";
import { Driver } from "../../../types/driver";

// --- SCHEMAS ---
const fuelSchema = z.object({
  vehiculo_id: z.string().min(1, "Requerido"),
  conductor_id: z.string().min(1, "Requerido"),
  fecha: z.string().min(1, "Requerido"),
  galones: z.number().min(0.1),
  costo_total: z.number().min(1000),
  kilometraje: z.number().min(1),
  estacion_servicio: z.string().min(3),
  full_carga: z.boolean()
});

const expenseSchema = z.object({
  vehiculo_id: z.string().min(1, "Requerido"),
  conductor_id: z.string().min(1, "Requerido"),
  fecha: z.string().min(1, "Requerido"),
  tipo: z.enum(['peaje', 'viatico', 'parqueadero', 'lavado_ruta', 'otro']),
  descripcion: z.string().min(3),
  costo: z.number().min(100),
  soporte_ref: z.string().optional()
});

// --- HELPER TABS (FIXED COLORS) ---
function Tabs({ children }: { children?: React.ReactNode }) { return <div className="flex flex-col gap-4">{children}</div>; }
function TabsList({ children }: { children?: React.ReactNode }) { return <div className="flex p-1 bg-muted/50 rounded-lg w-fit mb-2 overflow-x-auto border border-border">{children}</div>; }
function TabsTrigger({ value, activeTab, onClick, children }: { value: string, activeTab: string, onClick: (v: string) => void, children?: React.ReactNode }) {
  const isActive = value === activeTab;
  return (
    <button onClick={() => onClick(value)} className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 whitespace-nowrap ${isActive ? "bg-background text-foreground shadow-sm ring-1 ring-border" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}>
      {children}
    </button>
  );
}
function TabsContent({ value, activeTab, children }: { value: string, activeTab: string, children?: React.ReactNode }) {
  if (value !== activeTab) return null;
  return <div className="animate-in fade-in-50 slide-in-from-bottom-2 duration-300">{children}</div>;
}

export default function CostsPage() {
  const [activeTab, setActiveTab] = useState("fuel");
  const [fuelData, setFuelData] = useState<FuelRecord[]>([]);
  const [expenseData, setExpenseData] = useState<TravelExpense[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Modals
  const [isFuelModalOpen, setIsFuelModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Stats
  const totalFuelCost = fuelData.reduce((acc, curr) => acc + curr.costo_total, 0);
  const totalExpenseCost = expenseData.reduce((acc, curr) => acc + curr.costo, 0);
  const totalGal = fuelData.reduce((acc, curr) => acc + curr.galones, 0);
  const avgPrice = totalGal > 0 ? totalFuelCost / totalGal : 0;

  // Forms
  const fuelForm = useForm({ resolver: zodResolver(fuelSchema), defaultValues: { full_carga: true, fecha: new Date().toISOString().split('T')[0] } as any });
  const expenseForm = useForm({ resolver: zodResolver(expenseSchema), defaultValues: { tipo: 'peaje', fecha: new Date().toISOString().split('T')[0] } as any });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [f, e, v, d] = await Promise.all([
        getFuelRecords(),
        getExpenses(),
        getVehicles(),
        getDrivers()
      ]);
      setFuelData(f);
      setExpenseData(e);
      setVehicles(v);
      setDrivers(d);
    } catch(err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const onFuelSubmit = async (data: any) => {
    setIsSaving(true);
    try {
      await createFuelRecord(data);
      await fetchData();
      setIsFuelModalOpen(false);
      fuelForm.reset();
    } catch(e) { alert("Error al guardar"); }
    finally { setIsSaving(false); }
  };

  const onExpenseSubmit = async (data: any) => {
    setIsSaving(true);
    try {
      await createExpense(data);
      await fetchData();
      setIsExpenseModalOpen(false);
      expenseForm.reset();
    } catch(e) { alert("Error al guardar"); }
    finally { setIsSaving(false); }
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          {/* Fixed Title Color for Dark Mode */}
          <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Coins className="h-8 w-8 text-primary" /> Costos de Viaje
          </h2>
          <p className="text-muted-foreground mt-1">Control detallado de combustible, peajes y gastos operativos.</p>
        </div>
      </div>

      {/* KPI Stats - Fixed Backgrounds */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                  <Fuel className="h-6 w-6" />
              </div>
              <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase">Gasto Combustible</p>
                  <h3 className="text-2xl font-bold text-foreground">{formatCurrency(totalFuelCost)}</h3>
                  <p className="text-xs text-muted-foreground">Prom: {formatCurrency(avgPrice)}/Gal</p>
              </div>
          </div>
          <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase">Peajes y Otros</p>
                  <h3 className="text-2xl font-bold text-foreground">{formatCurrency(totalExpenseCost)}</h3>
                  <p className="text-xs text-muted-foreground">{expenseData.length} registros</p>
              </div>
          </div>
          <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Gauge className="h-6 w-6" />
              </div>
              <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase">Eficiencia Flota</p>
                  <h3 className="text-2xl font-bold text-foreground">8.5 Km/Gal</h3>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">+2% vs mes anterior</p>
              </div>
          </div>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm p-4 min-h-[500px]">
        <Tabs>
            <TabsList>
                <TabsTrigger value="fuel" activeTab={activeTab} onClick={setActiveTab}>
                    <Fuel className="h-4 w-4" /> Control Combustible
                </TabsTrigger>
                <TabsTrigger value="expenses" activeTab={activeTab} onClick={setActiveTab}>
                    <DollarSign className="h-4 w-4" /> Peajes y Gastos
                </TabsTrigger>
            </TabsList>

            {/* FUEL TAB */}
            <TabsContent value="fuel" activeTab={activeTab}>
                <div className="flex justify-end mb-4">
                    <Button onClick={() => setIsFuelModalOpen(true)} className="shadow-lg shadow-primary/20">
                        <Plus className="mr-2 h-4 w-4" /> Registrar Tanqueo
                    </Button>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Vehículo</TableHead>
                            <TableHead>Conductor</TableHead>
                            <TableHead>Estación</TableHead>
                            <TableHead>Galones</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead className="text-right">Km</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? <TableRow><TableCell colSpan={7} className="text-center h-24"><Loader2 className="animate-spin h-6 w-6 mx-auto"/></TableCell></TableRow> : 
                        fuelData.map(row => (
                            <TableRow key={row.id}>
                                <TableCell className="font-medium text-xs">{row.fecha}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Truck className="h-3 w-3 text-muted-foreground" /> {row.vehiculo_placa}
                                    </div>
                                </TableCell>
                                <TableCell className="text-xs text-muted-foreground">{row.conductor_nombre}</TableCell>
                                <TableCell className="text-xs">{row.estacion_servicio}</TableCell>
                                <TableCell className="font-bold">{row.galones}</TableCell>
                                <TableCell className="text-emerald-600 dark:text-emerald-400 font-medium">{formatCurrency(row.costo_total)}</TableCell>
                                <TableCell className="text-right text-xs text-muted-foreground">{row.kilometraje.toLocaleString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TabsContent>

            {/* EXPENSES TAB */}
            <TabsContent value="expenses" activeTab={activeTab}>
                <div className="flex justify-end mb-4">
                    <Button onClick={() => setIsExpenseModalOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="mr-2 h-4 w-4" /> Registrar Gasto
                    </Button>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Tipo</TableHead>
                            <TableHead>Vehículo</TableHead>
                            <TableHead>Descripción</TableHead>
                            <TableHead>Soporte</TableHead>
                            <TableHead className="text-right">Costo</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? <TableRow><TableCell colSpan={6} className="text-center h-24"><Loader2 className="animate-spin h-6 w-6 mx-auto"/></TableCell></TableRow> : 
                        expenseData.map(row => (
                            <TableRow key={row.id}>
                                <TableCell className="font-medium text-xs">{row.fecha}</TableCell>
                                <TableCell><Badge variant="outline" className="capitalize">{row.tipo.replace('_', ' ')}</Badge></TableCell>
                                <TableCell className="text-xs">{row.vehiculo_placa}</TableCell>
                                <TableCell className="text-sm">{row.descripcion}</TableCell>
                                <TableCell className="text-xs font-mono text-muted-foreground">{row.soporte_ref || 'N/A'}</TableCell>
                                <TableCell className="text-right font-medium">{formatCurrency(row.costo)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TabsContent>
        </Tabs>
      </div>

      {/* FUEL MODAL */}
      <Dialog open={isFuelModalOpen} onOpenChange={setIsFuelModalOpen}>
        <DialogContent>
            <DialogHeader><DialogTitle>Registrar Combustible</DialogTitle></DialogHeader>
            <form onSubmit={fuelForm.handleSubmit(onFuelSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1"><label className="text-xs font-bold">Vehículo</label>
                        <select {...fuelForm.register('vehiculo_id')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm">{vehicles.map(v => <option key={v.id} value={v.id}>{v.placa}</option>)}</select>
                    </div>
                    <div className="space-y-1"><label className="text-xs font-bold">Conductor</label>
                        <select {...fuelForm.register('conductor_id')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm">{drivers.map(d => <option key={d.id} value={d.id}>{d.nombre}</option>)}</select>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1"><label className="text-xs font-bold">Fecha</label><input type="date" {...fuelForm.register('fecha')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                    <div className="space-y-1"><label className="text-xs font-bold">Estación</label><input {...fuelForm.register('estacion_servicio')} placeholder="Nombre EDS" className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1"><label className="text-xs font-bold">Galones</label><input type="number" step="0.1" {...fuelForm.register('galones', {valueAsNumber: true})} className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                    <div className="space-y-1"><label className="text-xs font-bold">Costo Total</label><input type="number" {...fuelForm.register('costo_total', {valueAsNumber: true})} className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                    <div className="space-y-1"><label className="text-xs font-bold">Kilometraje</label><input type="number" {...fuelForm.register('kilometraje', {valueAsNumber: true})} className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                </div>
                <div className="flex items-center gap-2"><input type="checkbox" {...fuelForm.register('full_carga')} id="full" /><label htmlFor="full" className="text-sm">Tanque Lleno (Full)</label></div>
                <DialogFooter>
                    <Button type="submit" disabled={isSaving}>{isSaving ? <Loader2 className="animate-spin"/> : "Guardar"}</Button>
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>

      {/* EXPENSE MODAL */}
      <Dialog open={isExpenseModalOpen} onOpenChange={setIsExpenseModalOpen}>
        <DialogContent>
            <DialogHeader><DialogTitle>Registrar Gasto de Viaje</DialogTitle></DialogHeader>
            <form onSubmit={expenseForm.handleSubmit(onExpenseSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1"><label className="text-xs font-bold">Vehículo</label>
                        <select {...expenseForm.register('vehiculo_id')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm">{vehicles.map(v => <option key={v.id} value={v.id}>{v.placa}</option>)}</select>
                    </div>
                    <div className="space-y-1"><label className="text-xs font-bold">Conductor</label>
                        <select {...expenseForm.register('conductor_id')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm">{drivers.map(d => <option key={d.id} value={d.id}>{d.nombre}</option>)}</select>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1"><label className="text-xs font-bold">Fecha</label><input type="date" {...expenseForm.register('fecha')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                    <div className="space-y-1"><label className="text-xs font-bold">Tipo Gasto</label>
                        <select {...expenseForm.register('tipo')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm">
                            <option value="peaje">Peaje</option><option value="viatico">Viático (Alimentación/Hospedaje)</option><option value="parqueadero">Parqueadero</option><option value="lavado_ruta">Lavado en Ruta</option><option value="otro">Otro</option>
                        </select>
                    </div>
                </div>
                <div className="space-y-1"><label className="text-xs font-bold">Descripción</label><input {...expenseForm.register('descripcion')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1"><label className="text-xs font-bold">Costo</label><input type="number" {...expenseForm.register('costo', {valueAsNumber: true})} className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                    <div className="space-y-1"><label className="text-xs font-bold">No. Recibo / Ref</label><input {...expenseForm.register('soporte_ref')} className="w-full h-9 border border-input bg-background rounded px-2 text-sm"/></div>
                </div>
                <DialogFooter>
                    <Button type="submit" disabled={isSaving}>{isSaving ? <Loader2 className="animate-spin"/> : "Guardar"}</Button>
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
