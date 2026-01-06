
"use client";

import React, { useState, useEffect } from "react";
import { 
  Wallet, 
  TrendingUp, 
  AlertOctagon, 
  CheckCircle2, 
  Search, 
  Download, 
  Plus, 
  ArrowUpRight,
  Building2,
  FileText,
  Loader2,
  X
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "../../../components/ui/dialog";
import { getWalletOverview, registerPayment } from "../../../lib/services/wallet";
import { ClientBalance, PendingInvoice, PaymentRecord } from "../../../types/wallet";

// --- COMPONENTS WITH FIXED COLORS ---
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

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState("clients");
  const [isLoading, setIsLoading] = useState(true);
  
  // Data State
  const [balances, setBalances] = useState<ClientBalance[]>([]);
  const [invoices, setInvoices] = useState<PendingInvoice[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  
  // Invoice Filter State
  const [invoiceFilter, setInvoiceFilter] = useState<string>("all");

  // Modals State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isGeneralIncomeModalOpen, setIsGeneralIncomeModalOpen] = useState(false);
  
  // Single Invoice Payment State
  const [selectedInvoice, setSelectedInvoice] = useState<PendingInvoice | null>(null);
  
  // General Income Form State
  const [selectedClientId, setSelectedClientId] = useState<string>("");
  const [clientInvoices, setClientInvoices] = useState<PendingInvoice[]>([]);
  
  const [paymentAmount, setPaymentAmount] = useState<string>("");
  const [paymentDate, setPaymentDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState<string>("transferencia");
  const [paymentReference, setPaymentReference] = useState<string>("");
  
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
      setIsLoading(true);
      const data = await getWalletOverview();
      setBalances(data.balances);
      setInvoices(data.invoices);
      setPayments(data.payments);
      setIsLoading(false);
  };

  // --- FILTERING LOGIC ---
  const filteredInvoices = invoices.filter(inv => {
      if (invoiceFilter === 'all') return true;
      return inv.status === invoiceFilter;
  });

  const totalReceivable = balances.reduce((sum, c) => sum + c.total_debt, 0);
  const totalOverdue = balances.reduce((sum, c) => sum + c.overdue_debt, 0);
  const collectionEfficiency = totalReceivable > 0 ? Math.round(((totalReceivable - totalOverdue) / totalReceivable) * 100) : 100;

  const formatCurrency = (val: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(val);

  // --- HANDLERS ---

  // 1. Single Payment from Table
  const handlePaymentClick = (inv: PendingInvoice) => {
      setSelectedInvoice(inv);
      setPaymentAmount(inv.balance.toString());
      setPaymentDate(new Date().toISOString().split('T')[0]);
      setIsPaymentModalOpen(true);
  };

  // 2. Open General Income Modal
  const handleOpenGeneralIncome = () => {
      setSelectedClientId("");
      setSelectedInvoice(null);
      setClientInvoices([]);
      setPaymentAmount("");
      setPaymentReference("");
      setIsGeneralIncomeModalOpen(true);
  };

  // 3. Handle Client Selection in General Modal
  const handleClientSelect = (clientId: string) => {
      setSelectedClientId(clientId);
      const filteredInvoices = invoices.filter(inv => inv.client_id === clientId && inv.balance > 0);
      setClientInvoices(filteredInvoices);
      setSelectedInvoice(null);
      setPaymentAmount("");
  };

  // 4. Handle Invoice Selection in General Modal
  const handleInvoiceSelect = (invoiceId: string) => {
      const inv = invoices.find(i => i.id === invoiceId);
      if (inv) {
          setSelectedInvoice(inv);
          setPaymentAmount(inv.balance.toString());
      }
  };

  const handleRegisterPayment = async () => {
      if (!selectedInvoice || !paymentAmount) return;

      setIsSaving(true);
      
      const payload = { 
          invoiceId: selectedInvoice.id, 
          amount: parseFloat(paymentAmount),
          date: paymentDate,
          method: paymentMethod,
          reference: paymentReference
      };

      await registerPayment(payload);
      
      // Refresh Data (Mock)
      await loadData();
      
      setIsSaving(false);
      setIsPaymentModalOpen(false);
      setIsGeneralIncomeModalOpen(false);
      alert("Ingreso registrado correctamente.");
  };

  const handleDownloadStatement = () => {
      const headers = ['Cliente', 'NIT', 'Total Deuda', 'Vencido', 'Facturas Pendientes', 'Estado Riesgo'];
      const csvContent = [
          headers.join(';'),
          ...balances.map(b => [
              `"${b.client_name}"`,
              b.client_nit,
              b.total_debt,
              b.overdue_debt,
              b.invoices_count,
              b.risk_level
          ].join(';'))
      ].join('\r\n');

      const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Estado_Cuenta_Carga360_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Wallet className="h-8 w-8 text-primary" /> Cartera & Recaudo
          </h2>
          <p className="text-muted-foreground mt-1">Gestión de cobros, antigüedad de saldos y flujo de caja.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={handleDownloadStatement}>
                <Download className="h-4 w-4"/> Estado de Cuenta
            </Button>
            <Button className="shadow-lg shadow-primary/20 gap-2" onClick={handleOpenGeneralIncome}>
                <Plus className="h-4 w-4"/> Registrar Ingreso
            </Button>
        </div>
      </div>

      {/* KPI Cards - Fixed Colors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start">
                  <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total por Cobrar</p>
                      <h3 className="text-2xl font-bold text-foreground mt-1">{formatCurrency(totalReceivable)}</h3>
                  </div>
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400"><Building2 className="h-5 w-5"/></div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 font-medium">
                  <ArrowUpRight className="h-3 w-3" /> {invoices.length} facturas abiertas
              </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start">
                  <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Cartera Vencida</p>
                      <h3 className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">{formatCurrency(totalOverdue)}</h3>
                  </div>
                  <div className="p-2 bg-red-50 dark:bg-red-900/30 rounded-lg text-red-600 dark:text-red-400"><AlertOctagon className="h-5 w-5"/></div>
              </div>
              <div className="mt-4 text-xs text-muted-foreground">
                  Requiere gestión inmediata
              </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start">
                  <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Salud de Cartera</p>
                      <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{collectionEfficiency}%</h3>
                  </div>
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400"><TrendingUp className="h-5 w-5"/></div>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${collectionEfficiency}%` }}></div>
              </div>
          </div>
      </div>

      {/* Content */}
      <div className="bg-card rounded-xl border border-border shadow-sm p-4 min-h-[500px]">
          <Tabs>
              <TabsList>
                  <TabsTrigger value="clients" activeTab={activeTab} onClick={setActiveTab}>
                      <Building2 className="h-4 w-4" /> Resumen por Cliente
                  </TabsTrigger>
                  <TabsTrigger value="invoices" activeTab={activeTab} onClick={setActiveTab}>
                      <FileText className="h-4 w-4" /> Facturas Pendientes
                  </TabsTrigger>
                  <TabsTrigger value="payments" activeTab={activeTab} onClick={setActiveTab}>
                      <CheckCircle2 className="h-4 w-4" /> Pagos Recientes
                  </TabsTrigger>
              </TabsList>

              {/* CLIENTS TAB */}
              <TabsContent value="clients" activeTab={activeTab}>
                  <div className="flex justify-between mb-4">
                      <div className="relative w-64">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input type="text" placeholder="Buscar cliente..." className="pl-9 pr-4 py-2 border border-input bg-background rounded-md text-sm w-full" />
                      </div>
                  </div>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Cliente</TableHead>
                              <TableHead className="text-right">Total Deuda</TableHead>
<<<<<<< HEAD
                              <TableHead className="text-right">Vencido ({">"}30 días)</TableHead>
=======
                              <TableHead className="text-right">Vencido (>30 días)</TableHead>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                              <TableHead className="text-center">Facturas</TableHead>
                              <TableHead className="text-center">Riesgo</TableHead>
                              <TableHead></TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {isLoading ? (
                              <TableRow><TableCell colSpan={6} className="text-center h-24"><Loader2 className="animate-spin mx-auto"/></TableCell></TableRow>
                          ) : balances.map(client => (
                              <TableRow key={client.client_id}>
                                  <TableCell className="font-medium">
                                      {client.client_name}
                                      <div className="text-xs text-muted-foreground font-normal">NIT: {client.client_nit}</div>
                                  </TableCell>
                                  <TableCell className="text-right font-bold text-foreground">{formatCurrency(client.total_debt)}</TableCell>
                                  <TableCell className="text-right font-bold text-red-600 dark:text-red-400">{formatCurrency(client.overdue_debt)}</TableCell>
                                  <TableCell className="text-center"><Badge variant="outline">{client.invoices_count}</Badge></TableCell>
                                  <TableCell className="text-center">
                                      <Badge variant={client.risk_level === 'high' ? 'destructive' : client.risk_level === 'medium' ? 'warning' : 'success'}>
                                          {client.risk_level === 'high' ? 'ALTO' : client.risk_level === 'medium' ? 'MEDIO' : 'BAJO'}
                                      </Badge>
                                  </TableCell>
                                  <TableCell className="text-right">
                                      <Button variant="ghost" size="sm">Detalles</Button>
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </TabsContent>

              {/* INVOICES TAB */}
              <TabsContent value="invoices" activeTab={activeTab}>
                  <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
                      <div onClick={() => setInvoiceFilter('all')} className="cursor-pointer inline-flex">
                          <Badge 
                            variant={invoiceFilter === 'all' ? 'default' : 'outline'} 
                            className="hover:bg-slate-100"
                          >
                            Todos
                          </Badge>
                      </div>
                      <div onClick={() => setInvoiceFilter('corriente')} className="cursor-pointer inline-flex">
                          <Badge 
                            variant={invoiceFilter === 'corriente' ? 'success' : 'outline'} 
                            className={`${invoiceFilter !== 'corriente' ? 'text-green-600 border-green-200 hover:bg-green-50' : ''}`}
                          >
                            Corriente
                          </Badge>
                      </div>
                      <div onClick={() => setInvoiceFilter('vencido_1_30')} className="cursor-pointer inline-flex">
                          <Badge 
                            variant={invoiceFilter === 'vencido_1_30' ? 'warning' : 'outline'} 
                            className={`${invoiceFilter !== 'vencido_1_30' ? 'text-amber-600 border-amber-200 hover:bg-amber-50' : ''}`}
                          >
                            Vencido 1-30
                          </Badge>
                      </div>
                      <div onClick={() => setInvoiceFilter('vencido_31_60')} className="cursor-pointer inline-flex">
                          <Badge 
                            variant={invoiceFilter === 'vencido_31_60' ? 'destructive' : 'outline'} 
                            className={`${invoiceFilter !== 'vencido_31_60' ? 'text-orange-600 border-orange-200 hover:bg-orange-50' : ''}`}
                          >
                            Vencido 31-60
                          </Badge>
                      </div>
                      <div onClick={() => setInvoiceFilter('vencido_60_plus')} className="cursor-pointer inline-flex">
                          <Badge 
                            variant={invoiceFilter === 'vencido_60_plus' ? 'destructive' : 'outline'} 
                            className={`${invoiceFilter !== 'vencido_60_plus' ? 'text-red-600 border-red-200 hover:bg-red-50' : ''}`}
                          >
                            Vencido +60
                          </Badge>
                      </div>
                  </div>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Factura</TableHead>
                              <TableHead>Cliente</TableHead>
                              <TableHead>Vencimiento</TableHead>
                              <TableHead>Edad</TableHead>
                              <TableHead className="text-right">Saldo Pendiente</TableHead>
                              <TableHead className="text-right">Acción</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {filteredInvoices.length === 0 ? (
                              <TableRow><TableCell colSpan={6} className="text-center h-24 text-muted-foreground">No hay facturas en esta categoría.</TableCell></TableRow>
                          ) : filteredInvoices.map(inv => (
                              <TableRow key={inv.id}>
                                  <TableCell className="font-mono font-medium text-blue-700 dark:text-blue-400">{inv.invoice_number}</TableCell>
                                  <TableCell>{inv.client_name}</TableCell>
                                  <TableCell className="text-xs">{inv.due_date}</TableCell>
                                  <TableCell>
                                      {inv.days_overdue <= 0 ? (
                                          <Badge variant="success" className="text-[10px]">Al día</Badge>
                                      ) : (
                                          <Badge variant="destructive" className="text-[10px]">{inv.days_overdue} días</Badge>
                                      )}
                                  </TableCell>
                                  <TableCell className="text-right font-bold">{formatCurrency(inv.balance)}</TableCell>
                                  <TableCell className="text-right">
                                      <Button size="sm" className="h-7 text-xs bg-emerald-600 hover:bg-emerald-700" onClick={() => handlePaymentClick(inv)}>
                                          Registrar Pago
                                      </Button>
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </TabsContent>

              {/* PAYMENTS TAB */}
              <TabsContent value="payments" activeTab={activeTab}>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Fecha</TableHead>
                              <TableHead>Cliente</TableHead>
                              <TableHead>Factura Ref.</TableHead>
                              <TableHead>Método</TableHead>
                              <TableHead>Ref. Pago</TableHead>
                              <TableHead className="text-right">Monto Recibido</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {payments.map(pay => (
                              <TableRow key={pay.id}>
                                  <TableCell className="text-xs">{pay.date}</TableCell>
                                  <TableCell>{pay.client_name}</TableCell>
                                  <TableCell className="font-mono text-xs">{pay.invoice_id}</TableCell>
                                  <TableCell className="capitalize">{pay.method}</TableCell>
                                  <TableCell className="font-mono text-xs text-muted-foreground">{pay.reference}</TableCell>
                                  <TableCell className="text-right font-bold text-emerald-600 dark:text-emerald-400">+{formatCurrency(pay.amount)}</TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </TabsContent>
          </Tabs>
      </div>

      {/* QUICK PAYMENT MODAL (From Invoice List) */}
      <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen}>
          <DialogContent className="bg-card border border-border text-foreground">
              <DialogHeader>
                  <DialogTitle>Registrar Recaudo</DialogTitle>
                  <DialogDescription>Aplicar pago a la factura {selectedInvoice?.invoice_number}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                  <div className="p-3 bg-muted rounded border border-border flex justify-between items-center">
                      <span className="text-sm font-medium">Saldo Actual:</span>
                      <span className="font-bold text-lg">{formatCurrency(selectedInvoice?.balance || 0)}</span>
                  </div>
                  <div className="space-y-2">
                      <label className="text-sm font-medium">Monto a Pagar</label>
                      <input 
                        type="number" 
                        className="w-full h-10 border border-input bg-background rounded px-3 font-bold" 
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                      />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                          <label className="text-sm font-medium">Fecha Pago</label>
                          <input type="date" className="w-full h-10 border border-input bg-background rounded px-3 text-sm" value={paymentDate} onChange={e => setPaymentDate(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                          <label className="text-sm font-medium">Método</label>
                          <select className="w-full h-10 border border-input bg-background rounded px-3 text-sm text-foreground" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                              <option value="transferencia">Transferencia Bancaria</option>
                              <option value="cheque">Cheque</option>
                              <option value="efectivo">Efectivo</option>
                          </select>
                      </div>
                  </div>
                  <div className="space-y-2">
                      <label className="text-sm font-medium">Referencia / Comprobante</label>
                      <input type="text" className="w-full h-10 border border-input bg-background rounded px-3 text-sm" placeholder="Ej: TR-123456" value={paymentReference} onChange={e => setPaymentReference(e.target.value)} />
                  </div>
              </div>
              <DialogFooter>
                  <Button variant="outline" onClick={() => setIsPaymentModalOpen(false)}>Cancelar</Button>
                  <Button onClick={handleRegisterPayment} disabled={isSaving}>
                      {isSaving ? <Loader2 className="animate-spin h-4 w-4" /> : "Confirmar Pago"}
                  </Button>
              </DialogFooter>
          </DialogContent>
      </Dialog>

      {/* GENERAL INCOME MODAL */}
      <Dialog open={isGeneralIncomeModalOpen} onOpenChange={setIsGeneralIncomeModalOpen}>
          <DialogContent className="sm:max-w-[500px] bg-card border border-border text-foreground">
              <DialogHeader>
                  <DialogTitle>Registrar Ingreso General</DialogTitle>
                  <DialogDescription>Seleccione cliente y factura para registrar el pago.</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 py-2">
                  
                  {/* Step 1: Select Client */}
                  <div className="space-y-2">
                      <label className="text-sm font-medium">1. Seleccionar Cliente</label>
                      <select 
                        className="w-full h-10 border border-input bg-background rounded px-3 text-sm text-foreground"
                        value={selectedClientId}
                        onChange={(e) => handleClientSelect(e.target.value)}
                      >
                          <option value="">-- Seleccionar --</option>
                          {balances.map(b => (
                              <option key={b.client_id} value={b.client_id}>{b.client_name}</option>
                          ))}
                      </select>
                  </div>

                  {/* Step 2: Select Invoice (Shows only after client select) */}
                  {selectedClientId && (
                      <div className="space-y-2 animate-in fade-in slide-in-from-top-1">
                          <label className="text-sm font-medium">2. Seleccionar Factura ({clientInvoices.length} Pendientes)</label>
                          {clientInvoices.length === 0 ? (
                              <div className="p-3 bg-green-50 text-green-700 text-sm rounded border border-green-200">
                                  Este cliente no tiene facturas pendientes.
                              </div>
                          ) : (
                              <select 
                                className="w-full h-10 border border-input bg-background rounded px-3 text-sm text-foreground"
                                value={selectedInvoice?.id || ""}
                                onChange={(e) => handleInvoiceSelect(e.target.value)}
                              >
                                  <option value="">-- Seleccionar Factura --</option>
                                  {clientInvoices.map(inv => (
                                      <option key={inv.id} value={inv.id}>
                                          {inv.invoice_number} - Vence: {inv.due_date} - Saldo: {formatCurrency(inv.balance)}
                                      </option>
                                  ))}
                              </select>
                          )}
                      </div>
                  )}

                  {/* Step 3: Payment Details */}
                  {selectedInvoice && (
                      <div className="animate-in fade-in slide-in-from-top-1 space-y-4 pt-2 border-t border-border mt-2">
                          <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                  <label className="text-sm font-medium">Monto Recibido</label>
                                  <input 
                                    type="number" 
                                    className="w-full h-10 border border-input bg-background rounded px-3 font-bold text-emerald-700 dark:text-emerald-400" 
                                    value={paymentAmount}
                                    onChange={(e) => setPaymentAmount(e.target.value)}
                                  />
                              </div>
                              <div className="space-y-2">
                                  <label className="text-sm font-medium">Fecha Pago</label>
                                  <input type="date" className="w-full h-10 border border-input bg-background rounded px-3 text-sm" value={paymentDate} onChange={e => setPaymentDate(e.target.value)} />
                              </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                  <label className="text-sm font-medium">Método</label>
                                  <select className="w-full h-10 border border-input bg-background rounded px-3 text-sm text-foreground" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                                      <option value="transferencia">Transferencia</option>
                                      <option value="cheque">Cheque</option>
                                      <option value="efectivo">Efectivo</option>
                                      <option value="consignacion">Consignación</option>
                                  </select>
                              </div>
                              <div className="space-y-2">
                                  <label className="text-sm font-medium">Referencia</label>
                                  <input type="text" className="w-full h-10 border border-input bg-background rounded px-3 text-sm" placeholder="# Comprobante" value={paymentReference} onChange={e => setPaymentReference(e.target.value)} />
                              </div>
                          </div>
                      </div>
                  )}
              </div>

              <DialogFooter>
                  <Button variant="outline" onClick={() => setIsGeneralIncomeModalOpen(false)}>Cancelar</Button>
                  <Button 
                    onClick={handleRegisterPayment} 
                    disabled={isSaving || !selectedInvoice || !paymentAmount}
                    className="bg-emerald-600 hover:bg-emerald-700"
                  >
                      {isSaving ? <Loader2 className="animate-spin h-4 w-4" /> : "Registrar Ingreso"}
                  </Button>
              </DialogFooter>
          </DialogContent>
      </Dialog>

    </div>
  );
}
