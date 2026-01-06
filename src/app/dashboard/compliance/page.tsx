
"use client";

import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  Search, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  UserCheck, 
  UploadCloud, 
  BarChart2, 
  Loader2,
  Lock,
  Plus
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "../../../components/ui/dialog";
import { getRiskChecks, createRiskCheck, getRiskFactors, getUiafReports, generateUiafReport } from "../../../lib/services/compliance";
import { RiskCheck, RiskFactor, UiafReport } from "../../../types/compliance";
<<<<<<< HEAD
import { cn } from "../../../lib/utils";

// --- COMPONENTS ---
function Tabs({ children }: { children?: React.ReactNode }) { return <div className="flex flex-col gap-4">{children}</div>; }
function TabsList({ children }: { children?: React.ReactNode }) { return <div className="flex p-1 bg-muted/30 border border-border rounded-xl w-fit mb-2 overflow-x-auto shadow-inner">{children}</div>; }
function TabsTrigger({ value, activeTab, onClick, children, activeClass, hoverClass }: { value: string, activeTab: string, onClick: (v: string) => void, children?: React.ReactNode, activeClass: string, hoverClass: string }) {
  const isActive = value === activeTab;
  return (
    <button 
      onClick={() => onClick(value)} 
      className={cn(
        "px-5 py-2.5 text-sm font-medium rounded-lg transition-all flex items-center gap-2 whitespace-nowrap group",
        isActive ? cn("bg-background shadow-md ring-1 ring-border font-bold scale-[1.02]", activeClass) : cn("text-muted-foreground hover:bg-muted/50", hoverClass)
      )}
    >
=======

// --- COMPONENTS ---
function Tabs({ children }: { children?: React.ReactNode }) { return <div className="flex flex-col gap-4">{children}</div>; }
function TabsList({ children }: { children?: React.ReactNode }) { return <div className="flex p-1 bg-muted/50 border border-border rounded-lg w-fit mb-2 overflow-x-auto">{children}</div>; }
function TabsTrigger({ value, activeTab, onClick, children }: { value: string, activeTab: string, onClick: (v: string) => void, children?: React.ReactNode }) {
  const isActive = value === activeTab;
  return (
    <button onClick={() => onClick(value)} className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 whitespace-nowrap ${isActive ? "bg-background text-foreground shadow-sm ring-1 ring-border" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      {children}
    </button>
  );
}
function TabsContent({ value, activeTab, children }: { value: string, activeTab: string, children?: React.ReactNode }) {
  if (value !== activeTab) return null;
  return <div className="animate-in fade-in-50 slide-in-from-bottom-2 duration-300">{children}</div>;
}

export default function CompliancePage() {
  const [activeTab, setActiveTab] = useState("checks");
  const [isLoading, setIsLoading] = useState(true);
  
  const [checks, setChecks] = useState<RiskCheck[]>([]);
  const [factors, setFactors] = useState<RiskFactor[]>([]);
  const [reports, setReports] = useState<UiafReport[]>([]);
  
  // Modal State
  const [isCheckModalOpen, setIsCheckModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // New Check Form State
  const [checkType, setCheckType] = useState("conductor");
  const [checkName, setCheckName] = useState("");
  const [checkDoc, setCheckDoc] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
      setIsLoading(true);
      const [c, f, r] = await Promise.all([
          getRiskChecks(),
          getRiskFactors(),
          getUiafReports()
      ]);
<<<<<<< HEAD
      setChecks(c || []);
      setFactors(f || []);
      setReports(r || []);
=======
      setChecks(c);
      setFactors(f);
      setReports(r);
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      setIsLoading(false);
  };

  const handleNewCheck = async () => {
      if (!checkName || !checkDoc) return;
      setIsProcessing(true);
      try {
          const newCheck = await createRiskCheck({
              entity_type: checkType,
              entity_name: checkName,
              entity_doc: checkDoc
          });
          setChecks(prev => [newCheck, ...prev]);
          setIsCheckModalOpen(false);
          setCheckName("");
          setCheckDoc("");
      } finally {
          setIsProcessing(false);
      }
  };

  const handleGenerateReport = async (type: string) => {
<<<<<<< HEAD
=======
      // Simulate report generation
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      const newRep = await generateUiafReport(type);
      setReports(prev => [newRep, ...prev]);
      alert("Reporte generado y enviado exitosamente a UIAF.");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-primary" /> Gestión de Riesgos LA/FT
          </h2>
          <p className="text-muted-foreground mt-1">Sistema de prevención de Lavado de Activos y Financiación del Terrorismo.</p>
        </div>
        <div className="flex gap-2">
            <Button className="shadow-lg shadow-primary/20 gap-2" onClick={() => setIsCheckModalOpen(true)}>
                <Search className="h-4 w-4"/> Nueva Validación
            </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start">
                  <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Validaciones Hoy</p>
                      <h3 className="text-2xl font-bold text-foreground mt-1">12</h3>
                  </div>
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400"><UserCheck className="h-5 w-5"/></div>
              </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start">
                  <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Alertas de Riesgo</p>
                      <h3 className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">1 Bloqueo</h3>
                  </div>
                  <div className="p-2 bg-red-50 dark:bg-red-900/30 rounded-lg text-red-600 dark:text-red-400"><AlertTriangle className="h-5 w-5"/></div>
              </div>
              <div className="mt-4 text-xs text-muted-foreground">
                  Coincidencia en listas restrictivas
              </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-start">
                  <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Reportes UIAF</p>
                      <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">Al día</h3>
                  </div>
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400"><FileText className="h-5 w-5"/></div>
              </div>
          </div>
      </div>

<<<<<<< HEAD
      <div className="bg-card rounded-2xl border border-border shadow-md p-5 min-h-[500px]">
          <Tabs>
              <TabsList>
                  <TabsTrigger 
                    value="checks" activeTab={activeTab} onClick={setActiveTab}
                    activeClass="text-blue-600 dark:text-blue-400" hoverClass="hover:text-blue-500"
                  >
                      <Search className="h-4 w-4" /> Consultas de Antecedentes
                  </TabsTrigger>
                  <TabsTrigger 
                    value="kyc" activeTab={activeTab} onClick={setActiveTab}
                    activeClass="text-emerald-600 dark:text-emerald-400" hoverClass="hover:text-emerald-500"
                  >
                      <UploadCloud className="h-4 w-4" /> Debida Diligencia
                  </TabsTrigger>
                  <TabsTrigger 
                    value="matrix" activeTab={activeTab} onClick={setActiveTab}
                    activeClass="text-amber-600 dark:text-amber-400" hoverClass="hover:text-amber-500"
                  >
                      <BarChart2 className="h-4 w-4" /> Matriz de Riesgo
                  </TabsTrigger>
                  <TabsTrigger 
                    value="uiaf" activeTab={activeTab} onClick={setActiveTab}
                    activeClass="text-rose-600 dark:text-rose-400" hoverClass="hover:text-rose-500"
                  >
=======
      <div className="bg-card rounded-xl border border-border shadow-sm p-4 min-h-[500px]">
          <Tabs>
              <TabsList>
                  <TabsTrigger value="checks" activeTab={activeTab} onClick={setActiveTab}>
                      <Search className="h-4 w-4" /> Consultas de Antecedentes
                  </TabsTrigger>
                  <TabsTrigger value="kyc" activeTab={activeTab} onClick={setActiveTab}>
                      <UploadCloud className="h-4 w-4" /> Debida Diligencia
                  </TabsTrigger>
                  <TabsTrigger value="matrix" activeTab={activeTab} onClick={setActiveTab}>
                      <BarChart2 className="h-4 w-4" /> Matriz de Riesgo
                  </TabsTrigger>
                  <TabsTrigger value="uiaf" activeTab={activeTab} onClick={setActiveTab}>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                      <Lock className="h-4 w-4" /> Reportes UIAF
                  </TabsTrigger>
              </TabsList>

              {/* CHECKS TAB */}
              <TabsContent value="checks" activeTab={activeTab}>
<<<<<<< HEAD
                  <div className="flex justify-between mb-6">
                      <div className="relative w-72">
                          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input type="text" placeholder="Buscar consulta..." className="pl-10 pr-4 py-2 bg-muted/10 border border-input rounded-xl text-sm w-full focus:ring-2 focus:ring-primary/20 outline-none" />
                      </div>
                  </div>
                  <div className="overflow-x-auto">
                  <Table>
                      <TableHeader>
                          <TableRow className="bg-muted/30">
=======
                  <div className="flex justify-between mb-4">
                      <div className="relative w-64">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input type="text" placeholder="Buscar consulta..." className="pl-9 pr-4 py-2 border border-input bg-background rounded-md text-sm w-full" />
                      </div>
                  </div>
                  <Table>
                      <TableHeader>
                          <TableRow>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                              <TableHead>Fecha</TableHead>
                              <TableHead>Entidad</TableHead>
                              <TableHead>Nombre / ID</TableHead>
                              <TableHead>Listas Consultadas</TableHead>
                              <TableHead>Resultado</TableHead>
                              <TableHead>Estado</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {isLoading ? (
<<<<<<< HEAD
                              <TableRow><TableCell colSpan={6} className="text-center h-24"><Loader2 className="animate-spin mx-auto text-primary"/></TableCell></TableRow>
                          ) : checks.map(check => (
                              <TableRow key={check.id} className="hover:bg-muted/20 transition-colors">
                                  <TableCell className="text-xs">{new Date(check.check_date).toLocaleString()}</TableCell>
                                  <TableCell className="capitalize text-xs font-bold text-slate-600 dark:text-slate-400">{check.entity_type}</TableCell>
                                  <TableCell>
                                      <div className="font-bold text-sm text-foreground">{check.entity_name}</div>
                                      <div className="text-xs text-muted-foreground font-mono">{check.entity_doc}</div>
                                  </TableCell>
                                  <TableCell className="text-[10px] text-muted-foreground">
=======
                              <TableRow><TableCell colSpan={6} className="text-center h-24"><Loader2 className="animate-spin mx-auto"/></TableCell></TableRow>
                          ) : checks.map(check => (
                              <TableRow key={check.id}>
                                  <TableCell className="text-xs">{new Date(check.check_date).toLocaleString()}</TableCell>
                                  <TableCell className="capitalize text-xs font-medium">{check.entity_type}</TableCell>
                                  <TableCell>
                                      <div className="font-medium text-sm">{check.entity_name}</div>
                                      <div className="text-xs text-muted-foreground">{check.entity_doc}</div>
                                  </TableCell>
                                  <TableCell className="text-xs text-muted-foreground">
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                                      {check.lists_checked.join(", ")}
                                  </TableCell>
                                  <TableCell>
                                      {check.risk_level === 'alto' || check.risk_level === 'critico' ? (
<<<<<<< HEAD
                                          <div className="flex items-center gap-1 text-red-600 dark:text-red-400 font-black text-xs animate-pulse">
=======
                                          <div className="flex items-center gap-1 text-red-600 dark:text-red-400 font-bold text-xs">
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                                              <XCircle className="h-3 w-3" /> COINCIDENCIA
                                          </div>
                                      ) : (
                                          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                                              <CheckCircle2 className="h-3 w-3" /> SIN NOVEDAD
                                          </div>
                                      )}
<<<<<<< HEAD
                                      {check.matches_found && <div className="text-[10px] text-red-500 mt-1 max-w-[150px] italic">{check.matches_found}</div>}
=======
                                      {check.matches_found && <div className="text-[10px] text-red-500 mt-1">{check.matches_found}</div>}
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                                  </TableCell>
                                  <TableCell>
                                      <Badge variant={check.status === 'aprobado' ? 'success' : check.status === 'rechazado' ? 'destructive' : 'warning'}>
                                          {check.status.toUpperCase()}
                                      </Badge>
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
<<<<<<< HEAD
                  </div>
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
              </TabsContent>

              {/* KYC TAB */}
              <TabsContent value="kyc" activeTab={activeTab}>
<<<<<<< HEAD
                  <div className="p-12 text-center bg-muted/20 rounded-2xl border-2 border-dashed border-border flex flex-col items-center">
                      <div className="p-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-full text-emerald-600 dark:text-emerald-400 mb-4">
                        <UploadCloud className="h-10 w-10" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">Gestión Documental SARLAFT</h3>
                      <p className="text-muted-foreground mt-2 text-sm max-w-md mx-auto">
                          Módulo central de Debida Diligencia. Cargue aquí los formularios de conocimiento del cliente, certificados y verificaciones OEA.
                      </p>
                      <Button className="mt-8 bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-500/20 gap-2">
                        <Plus className="h-4 w-4" /> Vincular Expediente
                      </Button>
=======
                  <div className="p-8 text-center bg-muted/30 rounded-lg border border-dashed border-border">
                      <UploadCloud className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium text-foreground">Repositorio Documental</h3>
                      <p className="text-muted-foreground mt-2 text-sm max-w-md mx-auto">
                          Aquí se almacenan los formularios de conocimiento del cliente y soportes de debida diligencia. Seleccione un conductor o cliente para cargar documentos.
                      </p>
                      <Button variant="outline" className="mt-6 bg-background">Seleccionar Tercero</Button>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                  </div>
              </TabsContent>

              {/* MATRIX TAB */}
              <TabsContent value="matrix" activeTab={activeTab}>
                  <div className="grid grid-cols-1 gap-4">
                      {factors.map(factor => (
<<<<<<< HEAD
                          <div key={factor.id} className="flex items-start p-5 border border-border rounded-xl bg-card shadow-sm hover:shadow-md transition-all group">
                              <div className={cn(
                                "p-3 rounded-xl mr-5 transition-transform group-hover:scale-110",
                                factor.risk_score > 70 ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400'
                              )}>
                                  <AlertTriangle className="h-6 w-6" />
                              </div>
                              <div className="flex-1">
                                  <div className="flex justify-between items-center mb-1">
                                      <h4 className="font-black text-foreground uppercase tracking-wide text-sm">{factor.name}</h4>
                                      <Badge variant={factor.active ? 'success' : 'outline'}>{factor.active ? 'Activo' : 'Inactivo'}</Badge>
                                  </div>
                                  <p className="text-xs text-muted-foreground leading-relaxed">{factor.description}</p>
                                  <div className="mt-3 flex items-center gap-4">
                                      <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest bg-muted px-2 py-1 rounded">CAT: {factor.category}</div>
                                      <div className="flex-1 bg-muted h-1 rounded-full overflow-hidden">
                                          <div className={cn("h-full", factor.risk_score > 70 ? "bg-red-500" : "bg-orange-500")} style={{width: `${factor.risk_score}%`}}></div>
                                      </div>
                                      <div className="text-xs font-bold text-foreground">{factor.risk_score}/100</div>
=======
                          <div key={factor.id} className="flex items-start p-4 border border-border rounded-lg bg-card shadow-sm">
                              <div className={`p-3 rounded-lg mr-4 ${
                                  factor.risk_score > 70 ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400'
                              }`}>
                                  <AlertTriangle className="h-6 w-6" />
                              </div>
                              <div className="flex-1">
                                  <div className="flex justify-between">
                                      <h4 className="font-bold text-foreground">{factor.name}</h4>
                                      <Badge variant={factor.active ? 'default' : 'outline'}>{factor.active ? 'Activo' : 'Inactivo'}</Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground mt-1">{factor.description}</p>
                                  <div className="mt-2 text-xs font-mono text-muted-foreground">
                                      Categoría: {factor.category.toUpperCase()} | Score: {factor.risk_score}/100
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              </TabsContent>

              {/* UIAF TAB */}
              <TabsContent value="uiaf" activeTab={activeTab}>
<<<<<<< HEAD
                  <div className="flex flex-wrap gap-4 mb-8">
                      <Button variant="outline" onClick={() => handleGenerateReport('ROS')} className="h-12 border-red-200 text-red-700 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:text-red-300 dark:border-red-900/50 shadow-sm">
                          <AlertTriangle className="h-4 w-4 mr-2" /> Reportar Operación Sospechosa (ROS)
                      </Button>
                      <Button variant="outline" onClick={() => handleGenerateReport('Ausencia')} className="h-12 border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-900/50 shadow-sm">
                          <CheckCircle2 className="h-4 w-4 mr-2" /> Reporte de Ausencia UIAF
                      </Button>
                  </div>
                  <div className="bg-muted/10 rounded-xl border border-border p-1">
                  <Table>
                      <TableHeader>
                          <TableRow className="bg-muted/50 border-0">
                              <TableHead>Tipo de Reporte UIAF</TableHead>
                              <TableHead>Periodo Reportado</TableHead>
                              <TableHead>Fecha Generación</TableHead>
                              <TableHead>No. Registros</TableHead>
                              <TableHead>Estado Envío</TableHead>
=======
                  <div className="flex gap-4 mb-6">
                      <Button variant="outline" onClick={() => handleGenerateReport('ROS')} className="border-red-200 text-red-700 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800 dark:hover:bg-red-900/40">
                          Generar ROS (Operación Sospechosa)
                      </Button>
                      <Button variant="outline" onClick={() => handleGenerateReport('Ausencia')} className="border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800 dark:hover:bg-blue-900/40">
                          Generar Reporte Ausencia
                      </Button>
                  </div>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Tipo Reporte</TableHead>
                              <TableHead>Periodo</TableHead>
                              <TableHead>Fecha Generación</TableHead>
                              <TableHead>Registros</TableHead>
                              <TableHead>Estado Envio</TableHead>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {reports.map(rep => (
<<<<<<< HEAD
                              <TableRow key={rep.id} className="border-border">
                                  <TableCell className="font-black text-rose-600 dark:text-rose-400">{rep.report_type}</TableCell>
                                  <TableCell className="font-mono text-xs">{rep.period}</TableCell>
                                  <TableCell className="text-xs">{new Date(rep.generation_date).toLocaleDateString()}</TableCell>
                                  <TableCell className="text-center font-bold">{rep.records_count}</TableCell>
                                  <TableCell><Badge variant="success" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">ENVIADO OK</Badge></TableCell>
=======
                              <TableRow key={rep.id}>
                                  <TableCell className="font-bold">{rep.report_type}</TableCell>
                                  <TableCell>{rep.period}</TableCell>
                                  <TableCell>{new Date(rep.generation_date).toLocaleDateString()}</TableCell>
                                  <TableCell>{rep.records_count}</TableCell>
                                  <TableCell><Badge variant="success">ENVIADO</Badge></TableCell>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
<<<<<<< HEAD
                  </div>
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
              </TabsContent>
          </Tabs>
      </div>

      {/* VALIDATION MODAL */}
      <Dialog open={isCheckModalOpen} onOpenChange={setIsCheckModalOpen}>
<<<<<<< HEAD
          <DialogContent className="bg-card border border-border sm:max-w-[500px]">
              <DialogHeader>
                  <DialogTitle className="text-xl font-bold flex items-center gap-2">
                    <Search className="h-5 w-5 text-primary" /> Validación LA/FT Express
                  </DialogTitle>
                  <DialogDescription>
                      Cruce automático en listas Clinton, ONU, Interpol, Procuraduría y más.
                  </DialogDescription>
              </DialogHeader>
              <div className="space-y-5 py-4">
                  <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tipo de Contraparte</label>
                      <select 
                        className="w-full h-11 border border-input rounded-xl px-4 text-sm bg-background text-foreground focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm"
                        value={checkType}
                        onChange={(e) => setCheckType(e.target.value)}
                      >
                          <option value="conductor">Conductor / Operador</option>
                          <option value="vehiculo">Vehículo / Placa</option>
                          <option value="cliente">Cliente / Generador</option>
                          <option value="proveedor">Proveedor / Tercero</option>
                      </select>
                  </div>
                  <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Nombre o Razón Social</label>
                      <input 
                        className="w-full h-11 border border-input bg-background rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none shadow-sm transition-all" 
                        placeholder="Ej: Pablo Emilio E."
=======
          <DialogContent className="bg-card border border-border">
              <DialogHeader>
                  <DialogTitle>Nueva Validación de Antecedentes</DialogTitle>
                  <DialogDescription>
                      Consulta en tiempo real en listas restrictivas (Clinton, ONU, Interpol, etc.)
                  </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                  <div className="space-y-2">
                      <label className="text-sm font-medium">Tipo de Tercero</label>
                      <select 
                        className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background text-foreground focus:ring-2 focus:ring-primary/20"
                        value={checkType}
                        onChange={(e) => setCheckType(e.target.value)}
                      >
                          <option value="conductor">Conductor</option>
                          <option value="vehiculo">Vehículo / Propietario</option>
                          <option value="cliente">Cliente (Generador de Carga)</option>
                          <option value="proveedor">Proveedor</option>
                      </select>
                  </div>
                  <div className="space-y-2">
                      <label className="text-sm font-medium">Nombre / Razón Social</label>
                      <input 
                        className="w-full h-10 border border-input bg-background rounded-md px-3 text-sm focus:ring-2 focus:ring-primary/20" 
                        placeholder="Ej: Juan Perez"
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                        value={checkName}
                        onChange={(e) => setCheckName(e.target.value)}
                      />
                  </div>
                  <div className="space-y-2">
<<<<<<< HEAD
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">ID / NIT / Placa</label>
                      <input 
                        className="w-full h-11 border border-input bg-background rounded-xl px-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none shadow-sm transition-all font-mono" 
=======
                      <label className="text-sm font-medium">Documento ID / NIT / Placa</label>
                      <input 
                        className="w-full h-10 border border-input bg-background rounded-md px-3 text-sm focus:ring-2 focus:ring-primary/20" 
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                        placeholder="Ej: 70111222"
                        value={checkDoc}
                        onChange={(e) => setCheckDoc(e.target.value)}
                      />
                  </div>
<<<<<<< HEAD
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 text-xs rounded-xl border border-blue-200/50 dark:border-blue-800/30 flex gap-3 italic">
                      <Lock className="h-4 w-4 shrink-0 mt-0.5" />
                      Esta consulta será auditada por el oficial de cumplimiento y genera un log inalterable.
                  </div>
              </div>
              <DialogFooter className="gap-3">
                  <Button variant="ghost" onClick={() => setIsCheckModalOpen(false)}>Cancelar</Button>
                  <Button onClick={handleNewCheck} disabled={isProcessing || !checkName || !checkDoc} className="h-11 px-8 rounded-xl shadow-lg shadow-primary/20">
                      {isProcessing ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : <ShieldCheck className="h-4 w-4 mr-2" />}
                      {isProcessing ? "Validando..." : "Ejecutar Consulta"}
=======
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 text-xs rounded border border-blue-200 dark:border-blue-800/50">
                      Al procesar, se consultarán automáticamente las bases de datos configuradas en la matriz de riesgo.
                  </div>
              </div>
              <DialogFooter>
                  <Button variant="outline" onClick={() => setIsCheckModalOpen(false)}>Cancelar</Button>
                  <Button onClick={handleNewCheck} disabled={isProcessing || !checkName || !checkDoc}>
                      {isProcessing ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : <Search className="h-4 w-4 mr-2" />}
                      {isProcessing ? "Consultando..." : "Ejecutar Consulta"}
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                  </Button>
              </DialogFooter>
          </DialogContent>
      </Dialog>

    </div>
  );
}
