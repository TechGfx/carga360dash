
"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Plus, Search, Loader2, FileText, CheckCircle2, AlertTriangle, 
  Receipt, Building2, Calendar, DollarSign, Download, Send, AlertCircle, XCircle
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../components/ui/table";
import { Badge } from "../../../components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../../components/ui/dialog";
import { getInvoices, createInvoice, emitInvoiceToDian } from "../../../lib/services/invoicing";
import { Invoice, InvoiceFormData } from "../../../types/invoice";

// --- SCHEMA ---
const invoiceSchema = z.object({
  consecutive: z.string().optional(), // Auto-generated usually
  prefix: z.string().default("SETT"),
  number: z.number().default(0),
  
  company_name: z.string().default("TRANSPORTES CARGA360 S.A.S."),
  company_nit: z.string().default("900.123.456-7"),
  
  client_id: z.string().min(1, "ID Cliente requerido"),
  client_name: z.string().min(3, "Razón Social requerida"),
  client_nit: z.string().min(5, "NIT requerido"),
  client_email: z.string().email("Email inválido"),
  client_address: z.string().min(5, "Dirección requerida"),
  
  subtotal: z.number().min(0),
  tax_iva: z.number().min(0),
  retention: z.number().min(0),
  total: z.number().min(0),
  
  payment_method: z.enum(['1', '2']),
  payment_due_date: z.string().min(1, "Fecha vencimiento requerida"),
  
<<<<<<< HEAD
  status: z.enum(['borrador', 'firmada', 'enviada_dian', 'validada', 'rechazada', 'notificada_cliente']),
  // Fix: Add missing fields from InvoiceFormData to prevent type mismatch in useForm
  items: z.array(z.any()).default([]),
  pdf_url: z.string().optional()
=======
  status: z.enum(['borrador', 'firmada', 'enviada_dian', 'validada', 'rechazada', 'notificada_cliente'])
>>>>>>> 9512943437e087233e544770178480df0f8c6177
});

export default function InvoicingPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  
  const [emittingId, setEmittingId] = useState<string | null>(null);

<<<<<<< HEAD
  // Fix: Cast resolver to any to handle complex generic mapping between Zod inference and Omit-based InvoiceFormData
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceSchema) as any,
=======
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceSchema),
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    defaultValues: {
      prefix: "SETT",
      company_name: "TRANSPORTES CARGA360 S.A.S.",
      company_nit: "900.123.456-7",
      status: 'borrador',
      subtotal: 0,
      tax_iva: 0,
      retention: 0,
      total: 0,
      payment_method: '2',
      items: []
    }
  });

  // Watch for totals calculation
  const subtotal = watch('subtotal');
  const iva = watch('tax_iva');
  const rete = watch('retention');

  useEffect(() => {
      const total = (subtotal || 0) + (iva || 0) - (rete || 0);
      setValue('total', total);
  }, [subtotal, iva, rete, setValue]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const data = await getInvoices();
      setInvoices(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = () => {
      setIsModalOpen(true);
      reset({
          prefix: "SETT",
          company_name: "TRANSPORTES CARGA360 S.A.S.",
          company_nit: "900.123.456-7",
          status: 'borrador',
          subtotal: 0,
          tax_iva: 0,
          retention: 0,
          total: 0,
          payment_method: '2',
          items: []
      });
  };

  const onSubmit = async (data: InvoiceFormData) => {
      setIsSaving(true);
      setSaveError(null);
      try {
          const newInv = await createInvoice(data);
          // Auto-emit for demo purposes if needed, or just save as draft
          setInvoices(prev => [newInv, ...prev]);
          setIsModalOpen(false);
      } catch (e: any) {
          setSaveError("Error al crear factura");
      } finally {
          setIsSaving(false);
      }
  };

  const handleEmit = async (invoice: Invoice) => {
      setEmittingId(invoice.id);
      try {
          const updated = await emitInvoiceToDian(invoice);
          setInvoices(prev => prev.map(inv => inv.id === invoice.id ? updated : inv));
      } catch (e) {
          alert("Error conectando con DIAN");
      } finally {
          setEmittingId(null);
      }
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Receipt className="h-8 w-8 text-primary" /> Facturación Electrónica DIAN
          </h2>
          <p className="text-muted-foreground mt-1">Emisión de documentos soporte y facturas de venta.</p>
        </div>
        <Button onClick={handleOpenModal} className="shadow-lg shadow-primary/20 gap-2">
            <Plus className="h-4 w-4" /> Nueva Factura
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center justify-between">
              <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase">Facturado Mes</p>
                  <h3 className="text-2xl font-bold text-foreground mt-1">$45.2M</h3>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full">
                  <DollarSign className="h-6 w-6" />
              </div>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center justify-between">
              <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase">Docs. Emitidos</p>
                  <h3 className="text-2xl font-bold text-foreground mt-1">{invoices.length}</h3>
              </div>
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full">
                  <CheckCircle2 className="h-6 w-6" />
              </div>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center justify-between">
              <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase">Rechazos DIAN</p>
                  <h3 className="text-2xl font-bold text-foreground mt-1">0</h3>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full">
                  <AlertTriangle className="h-6 w-6" />
              </div>
          </div>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <Table>
              <TableHeader>
                  <TableRow>
                      <TableHead>No. Factura</TableHead>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Fecha Emisión</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Estado DIAN</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {isLoading ? (
                      <TableRow><TableCell colSpan={6} className="text-center h-24"><Loader2 className="animate-spin mx-auto"/></TableCell></TableRow>
                  ) : invoices.length === 0 ? (
                      <TableRow><TableCell colSpan={6} className="text-center h-24 text-muted-foreground">No hay facturas registradas.</TableCell></TableRow>
                  ) : (
                      invoices.map(inv => (
                          <TableRow key={inv.id}>
                              <TableCell className="font-mono font-medium">{inv.consecutive}</TableCell>
                              <TableCell>
                                  <div className="text-sm font-medium">{inv.client_name}</div>
                                  <div className="text-xs text-muted-foreground">{inv.client_nit}</div>
                              </TableCell>
                              <TableCell className="text-sm">{inv.created_at.split('T')[0]}</TableCell>
                              <TableCell className="font-bold text-sm">{formatCurrency(inv.total)}</TableCell>
                              <TableCell>
                                  <Badge variant={inv.status === 'validada' ? 'success' : inv.status === 'rechazada' ? 'destructive' : 'warning'}>
                                      {inv.status.replace('_', ' ').toUpperCase()}
                                  </Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                  {inv.status === 'borrador' ? (
                                      <Button 
                                        size="sm" 
                                        variant="outline" 
                                        className="h-7 text-xs border-blue-200 text-blue-700 hover:bg-blue-50"
                                        onClick={() => handleEmit(inv)}
                                        disabled={!!emittingId}
                                      >
                                          {emittingId === inv.id ? <Loader2 className="h-3 w-3 animate-spin"/> : "Emitir DIAN"}
                                      </Button>
                                  ) : (
                                      <div className="flex justify-end gap-1">
                                          {inv.xml_url && (
                                              <Button size="icon" variant="ghost" className="h-8 w-8" title="Descargar XML">
                                                  <FileText className="h-4 w-4 text-muted-foreground"/>
                                              </Button>
                                          )}
                                          {inv.pdf_url && (
                                              <Button size="icon" variant="ghost" className="h-8 w-8" title="Descargar PDF">
                                                  <Download className="h-4 w-4 text-muted-foreground"/>
                                              </Button>
                                          )}
                                      </div>
                                  )}
                              </TableCell>
                          </TableRow>
                      ))
                  )}
              </TableBody>
          </Table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="sm:max-w-[600px] bg-card border border-border">
              <DialogHeader>
                  <DialogTitle>Nueva Factura de Venta</DialogTitle>
                  <DialogDescription>Diligencie los datos para generar el documento electrónico.</DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
                  <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                          <label className="text-sm font-medium">Cliente (Razón Social)</label>
                          <input {...register("client_name")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
<<<<<<< HEAD
                          {errors.client_name && <span className="text-xs text-destructive">{(errors.client_name.message as string)}</span>}
=======
                          {errors.client_name && <span className="text-xs text-destructive">{errors.client_name.message}</span>}
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                      </div>
                      <div className="space-y-2">
                          <label className="text-sm font-medium">NIT / Cédula</label>
                          <input {...register("client_nit")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
<<<<<<< HEAD
                          {errors.client_nit && <span className="text-xs text-destructive">{(errors.client_nit.message as string)}</span>}
=======
                          {errors.client_nit && <span className="text-xs text-destructive">{errors.client_nit.message}</span>}
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                      </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                          <label className="text-sm font-medium">Email Recepción</label>
                          <input {...register("client_email")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
<<<<<<< HEAD
                          {errors.client_email && <span className="text-xs text-destructive">{(errors.client_email.message as string)}</span>}
=======
                          {errors.client_email && <span className="text-xs text-destructive">{errors.client_email.message}</span>}
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                      </div>
                      <div className="space-y-2">
                          <label className="text-sm font-medium">Fecha Vencimiento</label>
                          <input type="date" {...register("payment_due_date")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
<<<<<<< HEAD
                          {errors.payment_due_date && <span className="text-xs text-destructive">{(errors.payment_due_date.message as string)}</span>}
=======
                          {errors.payment_due_date && <span className="text-xs text-destructive">{errors.payment_due_date.message}</span>}
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                      </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-medium leading-none">Dirección Fiscal</label>
                     <input 
                       {...register("client_address")}
                       className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                     />
<<<<<<< HEAD
                     {errors.client_address && <span className="text-xs text-destructive">{(errors.client_address.message as string)}</span>}
=======
                     {errors.client_address && <span className="text-xs text-destructive">{errors.client_address.message}</span>}
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                  </div>

                  <div className="p-3 bg-muted rounded border border-border space-y-3">
                      <h4 className="text-sm font-bold flex items-center gap-2"><DollarSign className="h-4 w-4"/> Totales</h4>
                      <div className="grid grid-cols-3 gap-2">
                          <div className="space-y-1">
                              <label className="text-xs">Subtotal</label>
                              <input type="number" {...register("subtotal", {valueAsNumber: true})} className="flex h-8 w-full rounded border px-2 text-sm" />
                          </div>
                          <div className="space-y-1">
                              <label className="text-xs">IVA (19%)</label>
                              <input type="number" {...register("tax_iva", {valueAsNumber: true})} className="flex h-8 w-full rounded border px-2 text-sm" />
                          </div>
                          <div className="space-y-1">
                              <label className="text-xs">Retención</label>
                              <input type="number" {...register("retention", {valueAsNumber: true})} className="flex h-8 w-full rounded border px-2 text-sm" />
                          </div>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-border">
                          <span className="font-bold text-sm">Total a Pagar:</span>
                          <span className="font-bold text-lg">{formatCurrency(watch('total'))}</span>
                      </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded text-xs text-blue-800 dark:text-blue-300 flex gap-2 items-start border border-blue-100 dark:border-blue-900/50">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
                      <p>Al guardar, se generará automáticamente el XML UBL 2.1, se firmará digitalmente y se enviará al servicio SOAP de la DIAN.</p>
                  </div>

                  <DialogFooter className="mt-6">
                      <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                      <Button type="submit" disabled={isSaving}>
                          {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Emitir Factura
                      </Button>
                  </DialogFooter>
              </form>
          </DialogContent>
      </Dialog>

    </div>
  );
}
