
"use client";

import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
// ... imports
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Plus, Search, Pencil, Trash2, Loader2, Package, AlertTriangle, 
  MapPin, Filter, Copy, ShieldCheck, Database, Server, Building2, 
  Clock, Truck, Scale, FileText, CheckCircle2, ChevronDown
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../../components/ui/dialog";
import { CitySelect } from "../../../components/ui/city-select";
import { SearchableSelect } from "../../../components/ui/searchable-select"; // NEW

import { getRemesas, createRemesa, updateRemesa, deleteRemesa, transmitRemesaToRNDC } from "../../../lib/services/remesas";
import { Remesa, RemesaFormData } from "../../../types/remesa";
import { mockRemesas } from "../../../data/mock-remesas";
import { colombianInsurers } from "../../../data/insurers"; // NEW

// --- VALIDATION SCHEMA ---
const remesaSchema = z.object({
  consecutivo: z.string().optional(),
  
  // Actores
  remitente_tipo_id: z.enum(['C', 'N']),
  remitente_id: z.string().min(3, "Requerido"),
  remitente_nombre: z.string().min(3, "Requerido"),
  remitente_sede: z.string().min(1, "Requerido"),
  
  destinatario_tipo_id: z.enum(['C', 'N']),
  destinatario_id: z.string().min(3, "Requerido"),
  destinatario_nombre: z.string().min(3, "Requerido"),
  destinatario_sede: z.string().min(1, "Requerido"),
  
  ciudad_origen: z.string().min(3, "Origen requerido"),
  ciudad_destino: z.string().min(3, "Destino requerido"),
  direccion_entrega: z.string().min(5, "Dirección requerida"),

  // Carga
  naturaleza_carga: z.enum(['G', 'P', 'R', 'E', 'C']),
  descripcion_producto: z.string().min(3, "Describe el producto"),
  codigo_producto: z.string().min(4, "Código STCC requerido"),
  cantidad: z.number().min(1, "Cantidad > 0"),
  unidad_medida: z.enum(['1', '2']), // 1=kg, 2=gal
  tipo_empaque: z.enum(['10', '11', '12', '13', '14', '15', '16', '17']),
  peso_bultos: z.number().optional(),
  
  // Logística & Seguro
  horas_pacto_carga: z.number().min(0),
  minutos_pacto_carga: z.number().min(0).max(59),
  horas_pacto_descargue: z.number().min(0),
  minutos_pacto_descargue: z.number().min(0).max(59),
  
  dueno_poliza: z.enum(['E', 'R', 'D']),
  num_poliza: z.string().min(3, "No. Póliza requerido"),
  compania_seguro: z.string().min(2, "Aseguradora requerida"), // min 2 to allow custom
  vencimiento_poliza: z.string().min(10, "Fecha requerida"),

  valor_declarado: z.number().min(0),
  estado: z.enum(['pendiente', 'recolectado', 'en_bodega', 'en_transito', 'entregado', 'novedad', 'anulada']),
});

// --- COMPONENTS ---
function Tabs({ children, activeTab, onTabChange }: { children?: React.ReactNode, activeTab: string, onTabChange: (t: string) => void }) {
  return <div className="w-full flex flex-col h-full">{children}</div>;
}
function TabsList({ children }: { children?: React.ReactNode }) {
  return <div className="flex w-full space-x-1 rounded-lg bg-muted p-1 mb-4 shrink-0 border border-border overflow-x-auto">{children}</div>;
}
function TabsTrigger({ value, activeTab, onClick, children }: { value: string, activeTab: string, onClick: (v: string) => void, children?: React.ReactNode }) {
  const isActive = value === activeTab;
  return (
    <button type="button" onClick={() => onClick(value)} className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all whitespace-nowrap ${isActive ? "bg-background text-foreground shadow-sm ring-1 ring-border font-bold" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"}`}>{children}</button>
  );
}
function TabsContent({ value, activeTab, children }: { value: string, activeTab: string, children?: React.ReactNode }) {
  if (value !== activeTab) return null;
  return <div className="animate-in fade-in-50 duration-200 flex-1 overflow-y-auto pr-1 pb-4">{children}</div>;
}

// Updated Input Class to follow theme
const inputClass = "w-full h-9 border border-input rounded px-3 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all";

export default function RemesasPage() {
  const [remesas, setRemesas] = useState<Remesa[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("actores");
  const [editingRemesa, setEditingRemesa] = useState<Remesa | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | React.ReactNode | null>(null);
  const [isTransmitting, setIsTransmitting] = useState<string | null>(null);

  // Custom State for "Otra Aseguradora"
  const [showCustomInsurer, setShowCustomInsurer] = useState(false);

  const { control, register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<RemesaFormData>({
    resolver: zodResolver(remesaSchema) as any,
    defaultValues: { 
        estado: 'pendiente', 
        naturaleza_carga: 'G',
        unidad_medida: '1',
        tipo_empaque: '10',
        horas_pacto_carga: 4, minutos_pacto_carga: 0,
        horas_pacto_descargue: 4, minutos_pacto_descargue: 0,
        dueno_poliza: 'E',
        remitente_tipo_id: 'N',
        destinatario_tipo_id: 'N',
        remitente_sede: '1',
        destinatario_sede: '1'
    } as any
  });

  const currentInsurer = watch("compania_seguro");

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const data = await getRemesas();
      setRemesas(data);
    } catch (error) {
      setRemesas(mockRemesas);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleOpenModal = (remesa?: Remesa) => {
    setSaveError(null);
    setActiveTab("actores");
    if(remesa) {
        setEditingRemesa(remesa);
        // Map all fields
        Object.keys(remesa).forEach(key => setValue(key as any, (remesa as any)[key]));
        
        // Handle custom insurer logic
        if (remesa.compania_seguro && !colombianInsurers.includes(remesa.compania_seguro)) {
            setShowCustomInsurer(true);
        } else {
            setShowCustomInsurer(false);
        }
    } else {
        setEditingRemesa(null);
        reset({ 
            estado: 'pendiente', 
            naturaleza_carga: 'G',
            unidad_medida: '1',
            tipo_empaque: '10',
            horas_pacto_carga: 2, minutos_pacto_carga: 0,
            horas_pacto_descargue: 2, minutos_pacto_descargue: 0,
            dueno_poliza: 'E',
            remitente_tipo_id: 'N',
            destinatario_tipo_id: 'N',
            remitente_sede: '1',
            destinatario_sede: '1',
            cantidad: 0,
            valor_declarado: 0,
            compania_seguro: ''
        } as any);
        setShowCustomInsurer(false);
    }
    setIsModalOpen(true);
  }

  const onSubmit = async (data: RemesaFormData) => {
    setIsSaving(true);
    setSaveError(null);
    try {
      if (editingRemesa) {
        await updateRemesa(editingRemesa.id, data);
      } else {
        await createRemesa(data);
      }
      await fetchData();
      setIsModalOpen(false);
    } catch (error: any) {
      console.error(error);
      const sqlFix = `create table if not exists remesas ( ... );`; // Simplified for brevity in this specific update
      setSaveError("Error guardando la remesa. Verifique los campos o la conexión.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleTransmit = async (remesa: Remesa) => {
      setIsTransmitting(remesa.id);
      try {
          const updated = await transmitRemesaToRNDC(remesa);
          setRemesas(prev => prev.map(r => r.id === remesa.id ? updated : r));
      } catch (e) { alert("Error RNDC"); }
      finally { setIsTransmitting(null); }
  }

  return (
    <>
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
            <h2 className="text-3xl font-bold tracking-tight">Remesas Terrestres RNDC</h2>
            <p className="text-muted-foreground mt-1">Gestión de envíos y expedición RNDC (Proceso 3).</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="shadow-lg shadow-primary/20"><Plus className="mr-2 h-4 w-4" /> Nueva Remesa</Button>
      </div>

      <div className="rounded-md border bg-card shadow-sm overflow-hidden">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Consecutivo</TableHead>
                    <TableHead>Origen / Destino</TableHead>
                    <TableHead>Remitente / Destinatario</TableHead>
                    <TableHead>Carga</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">RNDC</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {remesas.map(r => (
                    <TableRow key={r.id}>
                        <TableCell className="font-bold">{r.consecutivo}</TableCell>
                        <TableCell>
                            <div className="text-sm">{r.ciudad_origen.split('-')[0]}</div>
                            <div className="text-xs text-muted-foreground">↓ {r.ciudad_destino.split('-')[0]}</div>
                        </TableCell>
                        <TableCell>
                            <div className="text-sm">{r.remitente_nombre}</div>
                            <div className="text-xs text-muted-foreground">→ {r.destinatario_nombre}</div>
                        </TableCell>
                        <TableCell>
                            <div className="text-sm">{r.descripcion_producto}</div>
                            <div className="text-xs text-muted-foreground">{r.cantidad} {r.unidad_medida === '1' ? 'Kg' : 'Gal'}</div>
                        </TableCell>
                        <TableCell><Badge variant="outline">{r.estado}</Badge></TableCell>
                        <TableCell className="text-right">
                            {r.rndc_estado === 'autorizado' ? (
                                <Badge variant="success" className="text-[10px]">RAD: {r.rndc_numero_radicado?.slice(-6)}</Badge>
                            ) : (
                                <Button variant="outline" size="sm" className="h-6 text-[10px]" onClick={() => handleTransmit(r)} disabled={!!isTransmitting}>
                                    {isTransmitting === r.id ? <Loader2 className="h-3 w-3 animate-spin"/> : "Expedir"}
                                </Button>
                            )}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </div>
    </div>

    {/* FIXED MODAL COLORS FOR DARK MODE */}
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen} className="w-[95%] max-w-4xl h-[80vh] p-0" contentClassName="p-0 overflow-hidden flex flex-col h-full" wrapperClassName="lg:pl-64">
        <div className="flex flex-col h-full bg-background rounded-lg overflow-hidden border border-border">
            <div className="p-6 pb-4 border-b border-border bg-background shrink-0">
                <DialogHeader>
                    <DialogTitle>{editingRemesa ? 'Editar Remesa RNDC' : 'Nueva Remesa RNDC'}</DialogTitle>
                    <DialogDescription>Diligencie todos los campos requeridos por el Ministerio.</DialogDescription>
                </DialogHeader>
            </div>
            <div className="flex-1 overflow-y-auto p-6 bg-muted/10">
                <form id="remesaForm" onSubmit={handleSubmit(onSubmit)} className="space-y-4 h-full flex flex-col">
                    <Tabs activeTab={activeTab} onTabChange={setActiveTab}>
                        <TabsList>
                            <TabsTrigger value="actores" activeTab={activeTab} onClick={setActiveTab}><Building2 className="h-4 w-4 mr-1"/> Actores</TabsTrigger>
                            <TabsTrigger value="carga" activeTab={activeTab} onClick={setActiveTab}><Package className="h-4 w-4 mr-1"/> Carga</TabsTrigger>
                            <TabsTrigger value="logistica" activeTab={activeTab} onClick={setActiveTab}><Clock className="h-4 w-4 mr-1"/> Logística</TabsTrigger>
                        </TabsList>

                        <TabsContent value="actores" activeTab={activeTab}>
                            <div className="grid grid-cols-2 gap-6 p-1">
                                <div className="space-y-3 border border-border p-3 rounded-lg bg-card shadow-sm">
                                    <h4 className="font-bold text-sm text-blue-800 dark:text-blue-400">Remitente</h4>
                                    <div className="flex gap-2">
                                        <select {...register("remitente_tipo_id")} className="w-16 h-9 border border-input rounded text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"><option value="N">NIT</option><option value="C">CC</option></select>
                                        <input {...register("remitente_id")} placeholder="Documento" className={inputClass} />
                                    </div>
                                    <input {...register("remitente_nombre")} placeholder="Nombre / Razón Social" className={inputClass} />
                                    <div className="flex gap-2">
                                        <div className="flex-1"><label className="text-xs text-muted-foreground">Sede</label><input {...register("remitente_sede")} className={inputClass} /></div>
                                        <div className="flex-[2]"><label className="text-xs text-muted-foreground">Origen</label><Controller control={control} name="ciudad_origen" render={({field}) => <CitySelect {...field} className="h-9" />}/></div>
                                    </div>
                                </div>
                                <div className="space-y-3 border border-border p-3 rounded-lg bg-card shadow-sm">
                                    <h4 className="font-bold text-sm text-blue-800 dark:text-blue-400">Destinatario</h4>
                                    <div className="flex gap-2">
                                        <select {...register("destinatario_tipo_id")} className="w-16 h-9 border border-input rounded text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"><option value="N">NIT</option><option value="C">CC</option></select>
                                        <input {...register("destinatario_id")} placeholder="Documento" className={inputClass} />
                                    </div>
                                    <input {...register("destinatario_nombre")} placeholder="Nombre / Razón Social" className={inputClass} />
                                    <div className="flex gap-2">
                                        <div className="flex-1"><label className="text-xs text-muted-foreground">Sede</label><input {...register("destinatario_sede")} className={inputClass} /></div>
                                        <div className="flex-[2]"><label className="text-xs text-muted-foreground">Destino</label><Controller control={control} name="ciudad_destino" render={({field}) => <CitySelect {...field} className="h-9" />}/></div>
                                    </div>
                                </div>
                                <div className="col-span-2 space-y-1">
                                    <label className="text-sm font-semibold">Dirección Entrega</label>
                                    <input {...register("direccion_entrega")} className={inputClass} />
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="carga" activeTab={activeTab}>
                            <div className="grid grid-cols-2 gap-6 p-1">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Producto (Descripción)</label>
                                    <input {...register("descripcion_producto")} className={inputClass} placeholder="Ej: TRIGO BLANCO" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Código Producto (STCC)</label>
                                    <input {...register("codigo_producto")} className={inputClass} placeholder="Ej: 000201" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Naturaleza</label>
                                    <select {...register("naturaleza_carga")} className={inputClass}>
                                        <option value="G">General</option><option value="P">Peligrosa</option><option value="R">Refrigerada</option><option value="C">Ganado</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Empaque</label>
                                    <select {...register("tipo_empaque")} className={inputClass}>
                                        <option value="10">Caja</option><option value="11">Paquete</option><option value="12">Contenedor</option><option value="17">Atados</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Cantidad / Peso</label>
                                    <div className="flex gap-2">
                                        <input type="number" {...register("cantidad", {valueAsNumber:true})} className={inputClass} />
                                        <select {...register("unidad_medida")} className="w-24 h-9 border border-input rounded text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"><option value="1">Kg</option><option value="2">Gal</option></select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Valor Declarado</label>
                                    <input type="number" {...register("valor_declarado", {valueAsNumber:true})} className={inputClass} />
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="logistica" activeTab={activeTab}>
                            <div className="grid grid-cols-2 gap-6 p-1">
                                <div className="border border-border p-3 rounded bg-card shadow-sm space-y-3">
                                    <h4 className="font-bold text-sm">Tiempos Pactados</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        <label className="text-xs text-muted-foreground">Cargue (Horas/Min)</label>
                                        <div className="flex gap-1">
                                            <input type="number" {...register("horas_pacto_carga", {valueAsNumber:true})} className="w-full border border-input rounded px-2 h-8 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                                            <input type="number" {...register("minutos_pacto_carga", {valueAsNumber:true})} className="w-full border border-input rounded px-2 h-8 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <label className="text-xs text-muted-foreground">Descargue (Horas/Min)</label>
                                        <div className="flex gap-1">
                                            <input type="number" {...register("horas_pacto_descargue", {valueAsNumber:true})} className="w-full border border-input rounded px-2 h-8 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                                            <input type="number" {...register("minutos_pacto_descargue", {valueAsNumber:true})} className="w-full border border-input rounded px-2 h-8 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                                        </div>
                                    </div>
                                </div>
                                <div className="border border-border p-3 rounded bg-card shadow-sm space-y-3">
                                    <h4 className="font-bold text-sm">Póliza de Seguro</h4>
                                    <div className="space-y-1">
                                        <label className="text-xs text-muted-foreground">Dueño Póliza</label>
                                        <select {...register("dueno_poliza")} className={inputClass}><option value="E">Empresa Transporte</option><option value="R">Remitente</option></select>
                                    </div>
                                    
                                    {/* ASEGURADORA SEARCHABLE SELECT */}
                                    <div className="space-y-1">
                                        <label className="text-xs text-muted-foreground">Aseguradora</label>
                                        {!showCustomInsurer ? (
                                            <Controller
                                                control={control}
                                                name="compania_seguro"
                                                render={({ field }) => (
                                                    <SearchableSelect
                                                        options={[...colombianInsurers, "OTRA"]}
                                                        value={field.value}
                                                        onChange={(val) => {
                                                            if (val === "OTRA") {
                                                                setShowCustomInsurer(true);
                                                                field.onChange(""); // Clear so user can type
                                                            } else {
                                                                field.onChange(val);
                                                            }
                                                        }}
                                                        placeholder="Buscar aseguradora..."
                                                        className="h-9"
                                                    />
                                                )}
                                            />
                                        ) : (
                                            <div className="flex gap-2">
                                                <input 
                                                    {...register("compania_seguro")} 
                                                    className={inputClass} 
                                                    placeholder="Escriba el nombre de la aseguradora..."
                                                    autoFocus
                                                />
                                                <Button 
                                                    type="button" 
                                                    variant="outline" 
                                                    size="icon" 
                                                    onClick={() => {
                                                        setShowCustomInsurer(false);
                                                        setValue("compania_seguro", "");
                                                    }}
                                                    title="Volver a la lista"
                                                >
                                                    <ChevronDown className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex gap-2">
                                        <div className="flex-1"><label className="text-xs text-muted-foreground">No. Póliza</label><input {...register("num_poliza")} className={inputClass} /></div>
                                        <div className="flex-1"><label className="text-xs text-muted-foreground">Vencimiento</label><input type="date" {...register("vencimiento_poliza")} className={inputClass} /></div>
                                    </div>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                    {saveError && <div className="bg-destructive/10 text-destructive text-xs p-2 rounded">{saveError}</div>}
                </form>
            </div>
            <div className="p-4 border-t border-border bg-muted/20 flex justify-end gap-3 shrink-0">
                <Button variant="outline" onClick={() => setIsModalOpen(false)} className="bg-background">Cancelar</Button>
                <Button form="remesaForm" type="submit" disabled={isSaving}>{isSaving ? <Loader2 className="animate-spin"/> : "Guardar Remesa"}</Button>
            </div>
        </div>
    </Dialog>
    </>
  );
}
