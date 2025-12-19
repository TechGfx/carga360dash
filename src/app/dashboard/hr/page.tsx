
"use client";

import React, { useState, useEffect } from "react";
import { 
  Users, 
  Briefcase, 
  DollarSign, 
  Calendar, 
  Loader2, 
  Plus, 
  FileCheck,
  Search,
  Wallet,
  Plane,
  AlertCircle
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../components/ui/table";
import { getEmployees, getPayrollRecords, emitPayrollToDIAN, getLoans, getVacations } from "../../../lib/services/hr";
import { Employee, PayrollRecord, Loan, VacationRequest } from "../../../types/hr";

// Components with fixed colors
function Tabs({ children }: { children?: React.ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>;
}
function TabsList({ children }: { children?: React.ReactNode }) {
  return <div className="flex p-1 bg-muted/50 rounded-lg w-fit mb-2 overflow-x-auto border border-border">{children}</div>;
}
function TabsTrigger({ value, activeTab, onClick, children }: { value: string, activeTab: string, onClick: (v: string) => void, children?: React.ReactNode }) {
  const isActive = value === activeTab;
  return (
    <button
      onClick={() => onClick(value)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 whitespace-nowrap ${
        isActive ? "bg-background text-foreground shadow-sm ring-1 ring-border" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
      }`}
    >
      {children}
    </button>
  );
}
function TabsContent({ value, activeTab, children }: { value: string, activeTab: string, children?: React.ReactNode }) {
  if (value !== activeTab) return null;
  return <div className="animate-in fade-in-50 slide-in-from-bottom-2 duration-300">{children}</div>;
}

export default function HRPage() {
  const [activeTab, setActiveTab] = useState("employees");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [payroll, setPayroll] = useState<PayrollRecord[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [vacations, setVacations] = useState<VacationRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [emittingId, setEmittingId] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [emp, pay, lns, vac] = await Promise.all([
          getEmployees(),
          getPayrollRecords(),
          getLoans(),
          getVacations()
        ]);
        setEmployees(emp);
        setPayroll(pay);
        setLoans(lns);
        setVacations(vac);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const handleEmitDian = async (id: string) => {
      setEmittingId(id);
      try {
          await emitPayrollToDIAN(id);
          setPayroll(prev => prev.map(p => p.id === id ? { ...p, estado: 'emitido_dian' } : p));
      } finally {
          setEmittingId(null);
      }
  };

  const formatCurrency = (val: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(val);

  if (isLoading) {
      return (
          <div className="flex h-96 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
      );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Briefcase className="h-8 w-8 text-primary" /> Recursos Humanos
          </h2>
          <p className="text-muted-foreground mt-1">Gestión integral de empleados, nómina electrónica y prestaciones sociales.</p>
        </div>
        <div className="flex gap-2">
            <Button className="shadow-lg shadow-primary/20"><Plus className="mr-2 h-4 w-4"/> Registrar Empleado</Button>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm p-4 min-h-[500px]">
          <Tabs>
              <TabsList>
                  <TabsTrigger value="employees" activeTab={activeTab} onClick={setActiveTab}>
                      <Users className="h-4 w-4" /> Personal
                  </TabsTrigger>
                  <TabsTrigger value="payroll" activeTab={activeTab} onClick={setActiveTab}>
                      <DollarSign className="h-4 w-4" /> Nómina Electrónica
                  </TabsTrigger>
                  <TabsTrigger value="loans" activeTab={activeTab} onClick={setActiveTab}>
                      <Wallet className="h-4 w-4" /> Préstamos
                  </TabsTrigger>
                  <TabsTrigger value="vacations" activeTab={activeTab} onClick={setActiveTab}>
                      <Plane className="h-4 w-4" /> Vacaciones
                  </TabsTrigger>
              </TabsList>

              {/* EMPLOYEES TAB */}
              <TabsContent value="employees" activeTab={activeTab}>
                  <div className="flex justify-between mb-4">
                      <div className="relative w-64">
                          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input type="text" placeholder="Buscar empleado..." className="pl-9 pr-4 py-2 border border-input bg-background rounded-md text-sm w-full" />
                      </div>
                  </div>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Empleado</TableHead>
                              <TableHead>Cargo</TableHead>
                              <TableHead>Salario Base</TableHead>
                              <TableHead>Contrato</TableHead>
                              <TableHead>Estado</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {employees.map(emp => (
                              <TableRow key={emp.id}>
                                  <TableCell>
                                      <div className="font-medium">{emp.nombre}</div>
                                      <div className="text-xs text-muted-foreground">CC: {emp.cedula}</div>
                                  </TableCell>
                                  <TableCell>{emp.cargo}</TableCell>
                                  <TableCell>{formatCurrency(emp.salario_base)}</TableCell>
                                  <TableCell className="capitalize">{emp.tipo_contrato.replace('_', ' ')}</TableCell>
                                  <TableCell>
                                      <Badge variant={emp.estado === 'activo' ? 'success' : 'neutral'}>{emp.estado}</Badge>
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </TabsContent>

              {/* PAYROLL TAB */}
              <TabsContent value="payroll" activeTab={activeTab}>
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 p-4 rounded-lg mb-6 flex items-start gap-3">
                      <div className="bg-blue-100 dark:bg-blue-800 p-2 rounded-full text-blue-600 dark:text-blue-300"><FileCheck className="h-5 w-5" /></div>
                      <div>
                          <h4 className="font-bold text-blue-900 dark:text-blue-300">Conexión DIAN Activa</h4>
                          <p className="text-sm text-blue-800 dark:text-blue-400">Las nóminas marcadas como "Emitidas" han sido transmitidas y validadas exitosamente.</p>
                      </div>
                  </div>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Periodo</TableHead>
                              <TableHead>Empleado</TableHead>
                              <TableHead>Devengado</TableHead>
                              <TableHead>Deducciones</TableHead>
                              <TableHead>Neto a Pagar</TableHead>
                              <TableHead>Estado DIAN</TableHead>
                              <TableHead className="text-right">Acción</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {payroll.map(pay => (
                              <TableRow key={pay.id}>
                                  <TableCell className="font-mono text-xs">{pay.periodo}</TableCell>
                                  <TableCell>
                                      <div className="font-medium text-sm">{pay.empleado_nombre}</div>
                                      <div className="text-xs text-muted-foreground">{pay.empleado_cargo}</div>
                                  </TableCell>
                                  <TableCell className="text-emerald-600 dark:text-emerald-400 font-medium text-xs">{formatCurrency(pay.devengado)}</TableCell>
                                  <TableCell className="text-red-500 text-xs">-{formatCurrency(pay.deducciones)}</TableCell>
                                  <TableCell className="font-bold text-sm">{formatCurrency(pay.neto_pagar)}</TableCell>
                                  <TableCell>
                                      <Badge variant={pay.estado === 'emitido_dian' ? 'success' : 'warning'}>
                                          {pay.estado === 'emitido_dian' ? 'TRANSMITIDO' : 'BORRADOR'}
                                      </Badge>
                                  </TableCell>
                                  <TableCell className="text-right">
                                      {pay.estado !== 'emitido_dian' && (
                                          <Button 
                                            size="sm" 
                                            variant="outline" 
                                            className="h-7 text-xs border-blue-200 text-blue-700 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800"
                                            onClick={() => handleEmitDian(pay.id)}
                                            disabled={!!emittingId}
                                          >
                                              {emittingId === pay.id ? <Loader2 className="h-3 w-3 animate-spin" /> : "Transmitir"}
                                          </Button>
                                      )}
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </TabsContent>

              {/* LOANS TAB */}
              <TabsContent value="loans" activeTab={activeTab}>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Empleado</TableHead>
                              <TableHead>Concepto</TableHead>
                              <TableHead>Monto Total</TableHead>
                              <TableHead>Saldo Pendiente</TableHead>
                              <TableHead>Cuotas</TableHead>
                              <TableHead>Estado</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {loans.length === 0 ? (
                              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">No hay préstamos activos.</TableCell></TableRow>
                          ) : loans.map(loan => (
                              <TableRow key={loan.id}>
                                  <TableCell className="font-medium">{(loan as any).empleado_nombre}</TableCell>
                                  <TableCell>{loan.descripcion}</TableCell>
                                  <TableCell>{formatCurrency(loan.monto_total)}</TableCell>
                                  <TableCell className="font-bold text-orange-600 dark:text-orange-400">{formatCurrency(loan.saldo_pendiente)}</TableCell>
                                  <TableCell>{loan.cuotas_pagadas} / {loan.cuotas_totales}</TableCell>
                                  <TableCell><Badge variant="outline">{loan.estado}</Badge></TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </TabsContent>

              {/* VACATIONS TAB */}
              <TabsContent value="vacations" activeTab={activeTab}>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Empleado</TableHead>
                              <TableHead>Fecha Salida</TableHead>
                              <TableHead>Fecha Regreso</TableHead>
                              <TableHead>Días Hábiles</TableHead>
                              <TableHead>Estado</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {vacations.length === 0 ? (
                              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground">No hay solicitudes recientes.</TableCell></TableRow>
                          ) : vacations.map(vac => (
                              <TableRow key={vac.id}>
                                  <TableCell className="font-medium">{(vac as any).empleado_nombre}</TableCell>
                                  <TableCell>{vac.fecha_inicio}</TableCell>
                                  <TableCell>{vac.fecha_fin}</TableCell>
                                  <TableCell>{vac.dias_habiles}</TableCell>
                                  <TableCell><Badge variant="success">{vac.estado}</Badge></TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </TabsContent>
          </Tabs>
      </div>
    </div>
  );
}
