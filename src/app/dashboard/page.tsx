<<<<<<< HEAD
"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { RevenueChart } from "../../components/dashboard/RevenueChart";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import Link from "../../lib/link";
import { mockDrivers } from "../../data/mock-drivers";
import { mockShipments } from "../../data/mock-shipments";
import { mockManifests } from "../../data/mock-manifests";
=======

"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic"; 
import { RevenueChart } from "../../components/dashboard/RevenueChart"; 
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge"; 
import Link from "../../lib/link"; 
import { mockDrivers } from "../../data/mock-drivers";
import { mockShipments } from "../../data/mock-shipments";
import { mockManifests } from "../../data/mock-manifests"; 
>>>>>>> 9512943437e087233e544770178480df0f8c6177

// Services
import { getDrivers } from "../../lib/services/drivers";
import { getShipments } from "../../lib/services/shipments";
<<<<<<< HEAD
import { getManifests } from "../../lib/services/manifests";
import { getMaintenanceRecords } from "../../lib/services/maintenance";
import { getRiskChecks } from "../../lib/services/compliance";
import { getWalletOverview } from "../../lib/services/wallet";
=======
import { getManifests } from "../../lib/services/manifests"; 
import { getMaintenanceRecords } from "../../lib/services/maintenance"; 
import { getRiskChecks } from "../../lib/services/compliance"; 
import { getWalletOverview } from "../../lib/services/wallet"; 
>>>>>>> 9512943437e087233e544770178480df0f8c6177

// Types
import { Driver } from "../../types/driver";
import { Shipment } from "../../types/shipment";
import { Manifest } from "../../types/manifest";
import { MaintenanceRecord } from "../../types/maintenance";
import { RiskCheck } from "../../types/compliance";

<<<<<<< HEAD
import {
  Truck,
  Users,
  CheckCircle2,
=======
import { 
  Truck, 
  Users, 
  CheckCircle2, 
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  AlertTriangle,
  Loader2,
  TrendingUp,
  Activity,
<<<<<<< HEAD
  Map as MapIcon,
=======
  Map as MapIcon, 
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  Package,
  MapPin,
  MoreHorizontal,
  ShieldAlert,
  Wallet,
  X,
  Fuel,
  Gauge,
  Phone,
  FileText,
  Search,
  ParkingCircle,
  QrCode,
  Navigation,
  ArrowUpRight,
  Zap,
  Play,
<<<<<<< HEAD
  Maximize2,
=======
  Maximize2
>>>>>>> 9512943437e087233e544770178480df0f8c6177
} from "lucide-react";
import { Dialog } from "../../components/ui/dialog";

// Dynamically import FleetMap with NO SSR to avoid window issues
const FleetMap = dynamic(() => import("../../components/maps/FleetMap"), {
  ssr: false,
<<<<<<< HEAD
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
      <Loader2 className="animate-spin" />
    </div>
  ),
});

// Componente para mostrar la hora de actualización (solo en cliente para evitar problemas de hidratación)
function LastUpdateTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    // This effect runs only on the client
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString("es-CO"));
    }, 1000);
    setTime(new Date().toLocaleTimeString("es-CO")); // Set initial time

    return () => clearInterval(timer); // Cleanup
  }, []);

  // On the server, and for the first render on the client, `time` will be null.
  if (time === null) {
    return (
      <div className="text-[10px] text-muted-foreground text-center pt-4 h-[20px]"></div>
    ); // Placeholder with fixed height
  }

  // This will only be rendered on the client after the component has mounted.
  return (
    <div className="text-[10px] text-muted-foreground text-center pt-4 h-[20px]">
      Última actualización: {time}
    </div>
  );
}

=======
  loading: () => <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground"><Loader2 className="animate-spin" /></div>,
});

>>>>>>> 9512943437e087233e544770178480df0f8c6177
export default function DashboardPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [financialData, setFinancialData] = useState<any[]>([]);
  const [manifests, setManifests] = useState<Manifest[]>([]);
  const [riskChecks, setRiskChecks] = useState<RiskCheck[]>([]);
  const [walletStats, setWalletStats] = useState({ pending: 0, overdue: 0 });
  const [isLoading, setIsLoading] = useState(true);

  // Monitor State
  const [isMonitorOpen, setIsMonitorOpen] = useState(false);
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
  const [monitorSearch, setMonitorSearch] = useState("");
<<<<<<< HEAD
  // State to control map rendering and prevent re-initialization
  const [mapKey, setMapKey] = useState(0);

  // Stats State
  const [stats, setStats] = useState({
    activeDrivers: 0,
    totalDrivers: 0,
    activeShipments: 0,
    deliveredToday: 0,
    alerts: 0,
    maintenance: 0,
=======

  // Stats State
  const [stats, setStats] = useState({
      activeDrivers: 0,
      totalDrivers: 0,
      activeShipments: 0,
      deliveredToday: 0,
      alerts: 0,
      maintenance: 0
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
<<<<<<< HEAD
        const [
          driversData,
          shipmentsData,
          manifestsData,
          maintenanceData,
          riskData,
          walletData,
        ] = await Promise.all([
          getDrivers().catch(() => []),
          getShipments().catch(() => []),
          getManifests().catch(() => []),
          getMaintenanceRecords().catch(() => []),
          getRiskChecks().catch(() => []),
          getWalletOverview().catch(() => ({ balances: [] })),
        ]);

=======
        const [driversData, shipmentsData, manifestsData, maintenanceData, riskData, walletData] = await Promise.all([
             getDrivers().catch(() => []),
             getShipments().catch(() => []),
             getManifests().catch(() => []),
             getMaintenanceRecords().catch(() => []),
             getRiskChecks().catch(() => []),
             getWalletOverview().catch(() => ({ balances: [] }))
        ]);
        
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        const useRealData = driversData && driversData.length > 0;

        let finalDrivers: Driver[] = [];
        let finalManifests: Manifest[] = [];
        let finalShipments: Shipment[] = [];

        if (useRealData) {
<<<<<<< HEAD
          // Función determinística para generar ubicaciones basadas en el ID (evita problemas de hidratación)
          const getDeterministicLocation = (id: string) => {
            let hash = 0;
            for (let i = 0; i < id.length; i++) {
              const char = id.charCodeAt(i);
              hash = (hash << 5) - hash + char;
              hash = hash & hash; // Convert to 32bit integer
            }
            const seed1 = (Math.abs(hash) % 1000) / 1000;
            const seed2 = (Math.abs(hash * 7) % 1000) / 1000;
            return {
              lat: 6.2518 + seed1 * 0.005,
              lng: -75.5636 + seed2 * 0.005,
              lastUpdated: "Sin reporte GPS (En Base)",
            };
          };

          finalDrivers = driversData.map((d: Driver) => {
            if (d.location && d.location.lat) return d;
            return {
              ...d,
              location: getDeterministicLocation(d.id),
            };
          });
          finalManifests = manifestsData;
          finalShipments = shipmentsData;
        } else {
          console.warn("DB vacía: Usando datos de demostración.");
          finalDrivers = mockDrivers;
          finalManifests = mockManifests;
          finalShipments = mockShipments;
=======
            finalDrivers = driversData.map((d: Driver) => {
                if (d.location && d.location.lat) return d;
                return {
                    ...d,
                    location: {
                        lat: 6.2518 + (Math.random() * 0.005), 
                        lng: -75.5636 + (Math.random() * 0.005),
                        lastUpdated: "Sin reporte GPS (En Base)"
                    }
                };
            });
            finalManifests = manifestsData;
            finalShipments = shipmentsData;
        } else {
            console.warn("DB vacía: Usando datos de demostración.");
            finalDrivers = mockDrivers;
            finalManifests = mockManifests;
            finalShipments = mockShipments;
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        }

        setDrivers(finalDrivers);
        setShipments(finalShipments);
        setManifests(finalManifests);
        setRiskChecks(riskData);

        const balances = (walletData as any).balances || [];
<<<<<<< HEAD
        const totalPending = balances.reduce(
          (acc: number, curr: any) => acc + (curr.total_debt || 0),
          0,
        );
        const totalOverdue = balances.reduce(
          (acc: number, curr: any) => acc + (curr.overdue_debt || 0),
          0,
        );
=======
        const totalPending = balances.reduce((acc: number, curr: any) => acc + (curr.total_debt || 0), 0);
        const totalOverdue = balances.reduce((acc: number, curr: any) => acc + (curr.overdue_debt || 0), 0);
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        setWalletStats({ pending: totalPending, overdue: totalOverdue });

        // --- FINANCIAL DATA ---
        const last6Months = Array.from({ length: 6 }, (_, i) => {
<<<<<<< HEAD
          const d = new Date();
          d.setMonth(d.getMonth() - i);
          return d;
        }).reverse();

        const chartData = last6Months.map((date) => {
          const monthKey = date.toISOString().slice(0, 7);
          const monthName = date.toLocaleString("es-CO", { month: "short" });

          const income = (finalManifests as Manifest[])
            .filter(
              (m) =>
                m.fecha_emision.startsWith(monthKey) && m.estado !== "anulado",
            )
            .reduce((sum, m) => sum + (m.valor_flete || 0), 0);

          const expense = (maintenanceData as MaintenanceRecord[])
            .filter(
              (m) =>
                m.fecha_entrada.startsWith(monthKey) &&
                m.estado !== "cancelado",
            )
            .reduce((sum, m) => sum + (m.costo_total || 0), 0);

          const isCurrentMonth =
            new Date().toISOString().slice(0, 7) === monthKey;
          const mockIncome =
            income === 0 && isCurrentMonth && !useRealData ? 15000000 : income;
          const mockExpense =
            expense === 0 && isCurrentMonth && !useRealData ? 4500000 : expense;

          return { month: monthName, income: mockIncome, expense: mockExpense };
=======
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            return d;
        }).reverse();

        const chartData = last6Months.map(date => {
            const monthKey = date.toISOString().slice(0, 7);
            const monthName = date.toLocaleString('es-CO', { month: 'short' });

            const income = (finalManifests as Manifest[])
                .filter(m => m.fecha_emision.startsWith(monthKey) && m.estado !== 'anulado')
                .reduce((sum, m) => sum + (m.valor_flete || 0), 0);

            const expense = (maintenanceData as MaintenanceRecord[])
                .filter(m => m.fecha_entrada.startsWith(monthKey) && m.estado !== 'cancelado')
                .reduce((sum, m) => sum + (m.costo_total || 0), 0);

            const isCurrentMonth = new Date().toISOString().slice(0, 7) === monthKey;
            const mockIncome = (income === 0 && isCurrentMonth && !useRealData) ? 15000000 : income;
            const mockExpense = (expense === 0 && isCurrentMonth && !useRealData) ? 4500000 : expense;

            return { month: monthName, income: mockIncome, expense: mockExpense };
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        });

        setFinancialData(chartData);

        // --- STATS ---
<<<<<<< HEAD
        const criticalRisks = riskData.filter(
          (r: RiskCheck) =>
            (r.risk_level === "alto" || r.risk_level === "critico") &&
            r.status !== "aprobado",
        ).length;
        const maintenanceCount = finalDrivers.filter(
          (d: Driver) => d.estado === "mantenimiento",
        ).length;

        setStats({
          activeDrivers: finalDrivers.filter(
            (d: Driver) => d.estado === "en_ruta",
          ).length,
          totalDrivers: finalDrivers.length,
          activeShipments: finalManifests.filter(
            (m: Manifest) =>
              m.estado === "en_transito" || m.estado === "emitido",
          ).length,
          deliveredToday:
            finalManifests.filter((m: Manifest) => m.estado === "cumplido")
              .length + (useRealData ? 0 : 42),
          alerts: maintenanceCount + criticalRisks,
          maintenance: maintenanceCount,
        });
=======
        const criticalRisks = riskData.filter((r: RiskCheck) => (r.risk_level === 'alto' || r.risk_level === 'critico') && r.status !== 'aprobado').length;
        const maintenanceCount = finalDrivers.filter((d: Driver) => d.estado === 'mantenimiento').length;

        setStats({
            activeDrivers: finalDrivers.filter((d: Driver) => d.estado === 'en_ruta').length,
            totalDrivers: finalDrivers.length,
            activeShipments: finalManifests.filter((m: Manifest) => m.estado === 'en_transito' || m.estado === 'emitido').length,
            deliveredToday: finalManifests.filter((m: Manifest) => m.estado === 'cumplido').length + (useRealData ? 0 : 42), 
            alerts: maintenanceCount + criticalRisks,
            maintenance: maintenanceCount
        });

>>>>>>> 9512943437e087233e544770178480df0f8c6177
      } catch (error) {
        console.error("Error initializing dashboard:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

<<<<<<< HEAD
  // Reinicializar el mapa cuando se abre/cierra el monitor para evitar conflictos
  useEffect(() => {
    if (isMonitorOpen) {
      setMapKey((prev) => prev + 1);
    }
  }, [isMonitorOpen]);

  const monitorDrivers = drivers.filter(
    (d) =>
      d.nombre.toLowerCase().includes(monitorSearch.toLowerCase()) ||
      d.vehiculo?.toLowerCase().includes(monitorSearch.toLowerCase()),
  );

  const selectedDriverData = drivers.find((d) => d.id === selectedDriverId);
  const selectedManifest = selectedDriverId
    ? manifests.find(
        (m) =>
          m.conductor_id === selectedDriverId &&
          [
            "borrador",
            "emitido",
            "pendiente",
            "en_transito",
            "recolectado",
          ].includes(m.estado),
      )
    : null;

  // --- HELPER PARA LIMPIAR NOMBRE DE RUTAS ---
  const cleanRouteName = (routeName: string | undefined) => {
    if (!routeName) return "Ruta Local";
    const parts = routeName.split(" - ");
    if (parts.length >= 4) {
      return `${parts[0]} - ${parts[2]}`;
=======
  const monitorDrivers = drivers.filter(d => 
      d.nombre.toLowerCase().includes(monitorSearch.toLowerCase()) || 
      d.vehiculo?.toLowerCase().includes(monitorSearch.toLowerCase())
  );

  const selectedDriverData = drivers.find(d => d.id === selectedDriverId);
  const selectedManifest = selectedDriverId ? manifests.find(m => 
      m.conductor_id === selectedDriverId && 
      ['borrador', 'emitido', 'pendiente', 'en_transito', 'recolectado'].includes(m.estado)
  ) : null;

  // --- HELPER PARA LIMPIAR NOMBRE DE RUTAS ---
  const cleanRouteName = (routeName: string | undefined) => {
    if (!routeName) return 'Ruta Local';
    const parts = routeName.split(' - ');
    if (parts.length >= 4) {
        return `${parts[0]} - ${parts[2]}`;
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    }
    return routeName;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
<<<<<<< HEAD
      {/* 1. HEADER & SLIM KPI STRIP */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-foreground">
              Mega Dashboard
            </h2>
            <p className="text-xs text-muted-foreground font-medium">
              Resumen ejecutivo de operaciones Carga360.
            </p>
          </div>
          <div className="hidden md:flex gap-6 bg-card border border-border rounded-full px-5 py-2 shadow-sm items-center">
            <div className="flex items-center gap-2 border-r border-border pr-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                Sistema Operativo
              </span>
            </div>
            <div className="text-xs font-medium text-muted-foreground">
              <span className="font-bold text-foreground">
                {stats.activeDrivers}
              </span>{" "}
              En ruta
            </div>
            <div className="text-xs font-medium text-muted-foreground">
              <span className="font-bold text-foreground">
                {stats.deliveredToday}
              </span>{" "}
              Cumplidos
            </div>
            <div className="text-xs font-medium text-muted-foreground">
              <span
                className={`font-bold ${stats.alerts > 0 ? "text-red-500" : "text-foreground"}`}
              >
                {stats.alerts}
              </span>{" "}
              Alertas
            </div>
          </div>
        </div>
=======
      
      {/* 1. HEADER & SLIM KPI STRIP */}
      <div className="flex flex-col gap-4">
          <div className="flex justify-between items-end">
            <div>
                <h2 className="text-2xl font-black tracking-tight text-foreground">Mega Dashboard</h2>
                <p className="text-xs text-muted-foreground font-medium">Resumen ejecutivo de operaciones Carga360.</p>
            </div>
            <div className="hidden md:flex gap-6 bg-card border border-border rounded-full px-5 py-2 shadow-sm items-center">
                 <div className="flex items-center gap-2 border-r border-border pr-6">
                     <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                     <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Sistema Operativo</span>
                 </div>
                 <div className="text-xs font-medium text-muted-foreground">
                    <span className="font-bold text-foreground">{stats.activeDrivers}</span> En ruta
                 </div>
                 <div className="text-xs font-medium text-muted-foreground">
                    <span className="font-bold text-foreground">{stats.deliveredToday}</span> Cumplidos
                 </div>
                 <div className="text-xs font-medium text-muted-foreground">
                    <span className={`font-bold ${stats.alerts > 0 ? 'text-red-500' : 'text-foreground'}`}>{stats.alerts}</span> Alertas
                 </div>
            </div>
          </div>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      </div>

      {/* 2. BENTO GRID LAYOUT */}
      <div className="grid grid-cols-12 gap-4 auto-rows-min">
<<<<<<< HEAD
        {/* A. MONITOR DE FLOTA (HERO - 7 COLS) */}
        <div
          onClick={() => setIsMonitorOpen(true)}
          className="col-span-12 lg:col-span-7 xl:col-span-8 group relative h-[260px] rounded-2xl overflow-hidden border border-border shadow-md cursor-pointer bg-slate-950 transition-all hover:shadow-xl hover:border-blue-500/30"
        >
          {/* REAL LIVE MAP BACKGROUND (Non-interactive for dashboard view) */}
          <div className="absolute inset-0 w-full h-full opacity-100 group-hover:scale-105 transition-transform duration-700">
            {!isMonitorOpen && (
              <FleetMap
                key={`dashboard-map-static-${mapKey}`}
                drivers={monitorDrivers}
                interactive={false}
              />
            )}
          </div>

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none"></div>

          {/* Floating Content (Always white because background is always map) */}
          <div className="absolute inset-0 p-8 flex flex-col justify-center items-start z-10">
            <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-md mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">
                En Vivo
              </span>
            </div>

            <h3 className="text-4xl font-black text-white tracking-tight mb-2 leading-none group-hover:text-blue-300 transition-colors drop-shadow-xl">
              Monitor de Flota
            </h3>

            <p className="text-slate-300 text-sm font-medium max-w-sm leading-relaxed mb-6 drop-shadow-lg text-shadow-sm">
              Visualiza la ubicación en tiempo real de{" "}
              <span className="text-white font-bold">
                {stats.totalDrivers} vehículos
              </span>
              , gestiona novedades y asigna cargas desde el mapa.
            </p>

            <div className="flex items-center gap-2 text-xs text-blue-400 group-hover:text-white transition-colors">
              <Maximize2 className="h-4 w-4" />
              <span className="font-semibold border-b border-blue-400/30 pb-0.5">
                Click para expandir pantalla completa
              </span>
            </div>
          </div>
        </div>

        {/* B. ACTION GRID (5 COLS) */}
        <div className="col-span-12 lg:col-span-5 xl:col-span-4 grid grid-rows-2 gap-4 h-[260px]">
          {/* B1. DESPACHAR (Primary Action) */}
          <Link
            href="/dashboard/manifests"
            className="row-span-1 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-5 text-white shadow-lg border border-white/10 hover:shadow-blue-500/30 transition-all hover:-translate-y-0.5 relative overflow-hidden group flex items-center justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <div className="p-1.5 bg-white/20 rounded-md">
                  <Zap className="h-4 w-4 text-yellow-300" />
                </div>
                <span className="text-xs font-bold text-blue-100 uppercase tracking-wider">
                  Acción Rápida
                </span>
              </div>
              <h4 className="text-2xl font-bold">Despachar Carga</h4>
              <p className="text-blue-100 text-xs mt-0.5">
                Crear manifiesto electrónico ahora.
              </p>
            </div>
            <div className="relative z-10 bg-white/10 p-3 rounded-full group-hover:scale-110 transition-transform">
              <FileText className="h-6 w-6 text-white" />
            </div>
            {/* Decor */}
            <div className="absolute -right-6 -bottom-10 opacity-10">
              <FileText className="w-32 h-32 rotate-12" />
            </div>
          </Link>

          {/* B2. SUB-ACTIONS (Split Row) - Fixed BG Colors */}
          <div className="row-span-1 grid grid-cols-2 gap-4">
            {/* Recaudo */}
            <Link
              href="/dashboard/wallet"
              className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:border-emerald-500/50 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div className="flex justify-between items-start">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Wallet className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-3 w-3 text-muted-foreground group-hover:text-emerald-400 transition-colors" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm mt-2">
                  Recaudo
                </h4>
                <span className="text-[10px] text-muted-foreground font-medium">
                  ${(walletStats.overdue / 1000000).toFixed(1)}M Vencido
                </span>
              </div>
            </Link>

            {/* Verificar */}
            <Link
              href="/dashboard/compliance"
              className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:border-orange-500/50 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div className="flex justify-between items-start">
                <div className="p-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                {stats.alerts > 0 && (
                  <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
                )}
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm mt-2">
                  Verificar
                </h4>
                <span className="text-[10px] text-muted-foreground font-medium">
                  Antecedentes LA/FT
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* C. ANALYTICS & ACTIVITY ROW */}
        <div className="col-span-12 lg:col-span-7 xl:col-span-8 h-[380px]">
          <RevenueChart
            data={financialData}
            className="h-full bg-slate-900 dark:border-slate-800"
          />
        </div>

        <div className="col-span-12 lg:col-span-5 xl:col-span-4 h-[380px] bg-card border border-border rounded-2xl shadow-sm flex flex-col overflow-hidden">
          <div className="p-5 border-b border-border flex justify-between items-center bg-muted/20">
            <div>
              <h3 className="font-bold text-sm text-foreground">
                Actividad Reciente
              </h3>
              <p className="text-[10px] text-muted-foreground font-medium">
                Manifiestos y movimiento de flota.
              </p>
            </div>
            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="flex-1 overflow-y-auto p-0 scrollbar-thin scrollbar-thumb-muted">
            {isLoading ? (
              <div className="h-full flex items-center justify-center text-muted-foreground gap-2">
                <Loader2 className="animate-spin" />
              </div>
            ) : (
              <div className="divide-y divide-border">
                {manifests.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground text-sm">
                    No hay manifiestos recientes.
                  </div>
                ) : (
                  manifests.slice(0, 6).map((man, idx) => (
                    <div
                      key={man.id}
                      className="p-4 hover:bg-muted/30 transition-colors flex gap-3 group cursor-pointer"
                    >
                      <div
                        className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center shrink-0 border ${
                          man.estado === "cumplido"
                            ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-500 border-emerald-100 dark:border-emerald-500/20"
                            : man.estado === "en_transito"
                              ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-500 border-blue-100 dark:border-blue-500/20"
                              : "bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-border"
                        }`}
                      >
                        <Truck className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <p
                            className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors"
                            title={man.ruta_nombre}
                          >
                            {cleanRouteName(man.ruta_nombre)}
                          </p>
                          <span className="text-[10px] text-muted-foreground font-medium whitespace-nowrap">
                            {man.fecha_emision.split("T")[0]}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate font-medium mt-0.5">
                          {man.conductor_nombre}
                        </p>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-1">
                          <FileText className="h-3 w-3" />
                          <span className="truncate">
                            {man.numero_manifiesto}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- FLEET MONITOR FULL SCREEN MODAL --- */}
      <Dialog
        open={isMonitorOpen}
=======
          
          {/* A. MONITOR DE FLOTA (HERO - 7 COLS) */}
          <div 
            onClick={() => setIsMonitorOpen(true)}
            className="col-span-12 lg:col-span-7 xl:col-span-8 group relative h-[260px] rounded-2xl overflow-hidden border border-border shadow-md cursor-pointer bg-slate-950 transition-all hover:shadow-xl hover:border-blue-500/30"
          >
              {/* REAL LIVE MAP BACKGROUND (Non-interactive for dashboard view) */}
              <div className="absolute inset-0 w-full h-full opacity-100 group-hover:scale-105 transition-transform duration-700">
                  <FleetMap drivers={monitorDrivers} interactive={false} />
              </div>
              
              {/* Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none"></div>

              {/* Floating Content (Always white because background is always map) */}
              <div className="absolute inset-0 p-8 flex flex-col justify-center items-start z-10">
                  <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-md mb-3">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">En Vivo</span>
                  </div>
                  
                  <h3 className="text-4xl font-black text-white tracking-tight mb-2 leading-none group-hover:text-blue-300 transition-colors drop-shadow-xl">
                      Monitor de Flota
                  </h3>
                  
                  <p className="text-slate-300 text-sm font-medium max-w-sm leading-relaxed mb-6 drop-shadow-lg text-shadow-sm">
                      Visualiza la ubicación en tiempo real de <span className="text-white font-bold">{stats.totalDrivers} vehículos</span>, gestiona novedades y asigna cargas desde el mapa.
                  </p>

                  <div className="flex items-center gap-2 text-xs text-blue-400 group-hover:text-white transition-colors">
                      <Maximize2 className="h-4 w-4" />
                      <span className="font-semibold border-b border-blue-400/30 pb-0.5">Click para expandir pantalla completa</span>
                  </div>
              </div>
          </div>

          {/* B. ACTION GRID (5 COLS) */}
          <div className="col-span-12 lg:col-span-5 xl:col-span-4 grid grid-rows-2 gap-4 h-[260px]">
              
              {/* B1. DESPACHAR (Primary Action) */}
              <Link href="/dashboard/manifests" className="row-span-1 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-5 text-white shadow-lg border border-white/10 hover:shadow-blue-500/30 transition-all hover:-translate-y-0.5 relative overflow-hidden group flex items-center justify-between">
                  <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-1">
                          <div className="p-1.5 bg-white/20 rounded-md"><Zap className="h-4 w-4 text-yellow-300" /></div>
                          <span className="text-xs font-bold text-blue-100 uppercase tracking-wider">Acción Rápida</span>
                      </div>
                      <h4 className="text-2xl font-bold">Despachar Carga</h4>
                      <p className="text-blue-100 text-xs mt-0.5">Crear manifiesto electrónico ahora.</p>
                  </div>
                  <div className="relative z-10 bg-white/10 p-3 rounded-full group-hover:scale-110 transition-transform">
                      <FileText className="h-6 w-6 text-white" />
                  </div>
                  {/* Decor */}
                  <div className="absolute -right-6 -bottom-10 opacity-10"><FileText className="w-32 h-32 rotate-12" /></div>
              </Link>

              {/* B2. SUB-ACTIONS (Split Row) - Fixed BG Colors */}
              <div className="row-span-1 grid grid-cols-2 gap-4">
                  {/* Recaudo */}
                  <Link href="/dashboard/wallet" className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:border-emerald-500/50 hover:shadow-md transition-all group flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                          <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                              <Wallet className="h-5 w-5" />
                          </div>
                          <ArrowUpRight className="h-3 w-3 text-muted-foreground group-hover:text-emerald-400 transition-colors" />
                      </div>
                      <div>
                          <h4 className="font-bold text-foreground text-sm mt-2">Recaudo</h4>
                          <span className="text-[10px] text-muted-foreground font-medium">${(walletStats.overdue/1000000).toFixed(1)}M Vencido</span>
                      </div>
                  </Link>

                  {/* Verificar */}
                  <Link href="/dashboard/compliance" className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:border-orange-500/50 hover:shadow-md transition-all group flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                          <div className="p-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg group-hover:bg-orange-600 group-hover:text-white transition-colors">
                              <ShieldAlert className="h-5 w-5" />
                          </div>
                          {stats.alerts > 0 && <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>}
                      </div>
                      <div>
                          <h4 className="font-bold text-foreground text-sm mt-2">Verificar</h4>
                          <span className="text-[10px] text-muted-foreground font-medium">Antecedentes LA/FT</span>
                      </div>
                  </Link>
              </div>
          </div>

          {/* C. ANALYTICS & ACTIVITY ROW */}
          <div className="col-span-12 lg:col-span-7 xl:col-span-8 h-[380px]">
              <RevenueChart data={financialData} className="h-full bg-slate-900 dark:border-slate-800" />
          </div>

          <div className="col-span-12 lg:col-span-5 xl:col-span-4 h-[380px] bg-card border border-border rounded-2xl shadow-sm flex flex-col overflow-hidden">
             <div className="p-5 border-b border-border flex justify-between items-center bg-muted/20">
                <div>
                    <h3 className="font-bold text-sm text-foreground">Actividad Reciente</h3>
                    <p className="text-[10px] text-muted-foreground font-medium">Manifiestos y movimiento de flota.</p>
                </div>
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
             </div>
             
             <div className="flex-1 overflow-y-auto p-0 scrollbar-thin scrollbar-thumb-muted">
                 {isLoading ? (
                    <div className="h-full flex items-center justify-center text-muted-foreground gap-2">
                        <Loader2 className="animate-spin" />
                    </div>
                 ) : (
                    <div className="divide-y divide-border">
                        {manifests.length === 0 ? (
                            <div className="p-8 text-center text-muted-foreground text-sm">
                                No hay manifiestos recientes.
                            </div>
                        ) : (
                            manifests.slice(0, 6).map((man, idx) => (
                                <div key={man.id} className="p-4 hover:bg-muted/30 transition-colors flex gap-3 group cursor-pointer">
                                    <div className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center shrink-0 border ${
                                        man.estado === 'cumplido' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-500 border-emerald-100 dark:border-emerald-500/20' :
                                        man.estado === 'en_transito' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-500 border-blue-100 dark:border-blue-500/20' :
                                        'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-border'
                                    }`}>
                                        <Truck className="h-4 w-4" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <p className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors" title={man.ruta_nombre}>
                                                {cleanRouteName(man.ruta_nombre)}
                                            </p>
                                            <span className="text-[10px] text-muted-foreground font-medium whitespace-nowrap">
                                                {man.fecha_emision.split('T')[0]}
                                            </span>
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate font-medium mt-0.5">{man.conductor_nombre}</p>
                                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-1">
                                            <FileText className="h-3 w-3" />
                                            <span className="truncate">{man.numero_manifiesto}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                 )}
             </div>
          </div>

      </div>

      {/* --- FLEET MONITOR FULL SCREEN MODAL --- */}
      <Dialog 
        open={isMonitorOpen} 
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        onOpenChange={setIsMonitorOpen}
        className="max-w-[95vw] w-full h-[90vh] p-0 bg-background border border-border rounded-2xl shadow-2xl overflow-hidden [&>button]:hidden"
        contentClassName="p-0 h-full"
      >
        <div className="flex flex-col h-full text-foreground">
<<<<<<< HEAD
          {/* Monitor Header */}
          <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-foreground tracking-wide">
                  MONITOR DE FLOTA
                </h2>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>{" "}
                    Sistema en línea
                  </span>
                  <span>|</span>
                  <span>{drivers.length} Unidades Totales</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex gap-6 mr-4">
                <div className="text-right border-r border-border pr-6">
                  <p className="text-[10px] text-muted-foreground uppercase">
                    Alertas Seguridad
                  </p>
                  <p
                    className={`text-sm font-bold ${stats.alerts > 0 ? "text-red-500" : "text-emerald-500"}`}
                  >
                    {stats.alerts} Activas
                  </p>
                </div>
                <div className="text-right border-r border-border pr-6">
                  <p className="text-[10px] text-muted-foreground uppercase">
                    Mantenimiento
                  </p>
                  <p className="text-sm font-bold text-amber-500">
                    {stats.maintenance} En Taller
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-muted-foreground uppercase">
                    En Tránsito
                  </p>
                  <p className="text-sm font-bold text-blue-500">
                    {stats.activeDrivers} Vehículos
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMonitorOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
          </div>

          {/* Monitor Body */}
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar List */}
            <div className="w-80 bg-card border-r border-border flex flex-col shrink-0 z-20">
              <div className="p-4 border-b border-border">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Buscar conductor o placa..."
                    className="w-full bg-background border border-input rounded-lg py-2 pl-9 pr-4 text-sm text-foreground focus:outline-none focus:border-primary"
                    value={monitorSearch}
                    onChange={(e) => setMonitorSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-muted">
                {monitorDrivers.map((driver) => (
                  <div
                    key={driver.id}
                    onClick={() => setSelectedDriverId(driver.id)}
                    className={`p-4 border-b border-border cursor-pointer transition-colors hover:bg-muted/50 ${selectedDriverId === driver.id ? "bg-muted border-l-4 border-l-blue-500" : "border-l-4 border-l-transparent"}`}
                  >
                    {/* Vehículo - Mostrar arriba del nombre con marca y modelo */}
                    {(driver.vehiculo_marca && driver.vehiculo_modelo) ||
                    driver.vehiculo_placa ? (
                      <div className="mb-2">
                        {driver.vehiculo_marca && driver.vehiculo_modelo ? (
                          <span className="text-sm font-bold text-foreground">
                            {driver.vehiculo_marca} {driver.vehiculo_modelo}
                          </span>
                        ) : driver.vehiculo ? (
                          <span className="text-sm font-bold text-foreground">
                            {driver.vehiculo}
                          </span>
                        ) : null}
                        {driver.vehiculo_placa && (
                          <span className="text-xs text-muted-foreground ml-2 font-mono">
                            {driver.vehiculo_placa}
                          </span>
                        )}
                      </div>
                    ) : null}

                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-medium text-muted-foreground">
                        {driver.nombre}
                      </span>
                      <Badge
                        variant={
                          driver.estado === "en_ruta"
                            ? "default"
                            : driver.estado === "mantenimiento"
                              ? "destructive"
                              : "secondary"
                        }
                        className="text-[10px] h-5"
                      >
                        {driver.estado === "activo"
                          ? "DISPONIBLE"
                          : driver.estado.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      {driver.estado === "en_ruta" ? (
                        <span className="flex items-center gap-1 text-blue-500">
                          <Truck className="h-3 w-3" /> En movimiento
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <ParkingCircle className="h-3 w-3" /> En Parqueadero
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Area */}
            <div className="flex-1 relative bg-slate-900 min-h-0">
              {isMonitorOpen && (
                <FleetMap
                  key={`dashboard-map-interactive-${mapKey}`}
                  drivers={monitorDrivers}
                  interactive={true}
                  className="absolute inset-0"
                  selectedDriverId={selectedDriverId}
                  onDriverDeselect={() => setSelectedDriverId(null)}
                />
              )}

              {/* Selected Driver Overlay Panel */}
              {selectedDriverData && (
                <div className="absolute top-0 left-0 h-full w-80 bg-card/95 backdrop-blur-md border-r border-border shadow-2xl z-[500] animate-in slide-in-from-left-full duration-300 flex flex-col">
                  {/* Panel Header */}
                  <div className="p-4 border-b border-border flex justify-between items-start bg-muted/30">
                    <div>
                      <h3 className="font-bold text-foreground text-lg flex items-center gap-2">
                        <Truck className="h-5 w-5 text-blue-500" />
                        {selectedDriverData.vehiculo}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Ficha Técnica en Vivo
                      </p>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6 text-muted-foreground hover:text-foreground rounded-full"
                      onClick={() => setSelectedDriverId(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="p-4 space-y-6 overflow-y-auto flex-1">
                    {/* Driver Info */}
                    <div className="flex items-center gap-3 pb-4 border-b border-border">
                      <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        {selectedDriverData.nombre.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-foreground">
                          {selectedDriverData.nombre}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <Phone className="h-3 w-3" />{" "}
                          {selectedDriverData.telefono}
                        </p>
                      </div>
                    </div>

                    {/* Active Manifest / Status Card */}
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold mb-2">
                        Operación Actual
                      </p>
                      {selectedManifest ? (
                        <div className="bg-card border border-border rounded-lg p-3 space-y-2 relative overflow-hidden group shadow-sm">
                          <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none">
                            <QrCode className="w-16 h-16" />
                          </div>
                          <div className="flex justify-between items-start relative z-10">
                            <Badge
                              variant="outline"
                              className="text-[10px] border-blue-500/30 text-blue-500 bg-blue-500/10"
                            >
                              {selectedManifest.numero_manifiesto}
                            </Badge>
                            <Badge
                              variant="secondary"
                              className={`text-[9px] ${
                                selectedManifest.estado === "emitido"
                                  ? "bg-amber-500/20 text-amber-500"
                                  : selectedManifest.estado === "en_transito"
                                    ? "bg-blue-500/20 text-blue-500"
                                    : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {selectedManifest.estado
                                .toUpperCase()
                                .replace("_", " ")}
                            </Badge>
                          </div>
                          <p className="text-sm text-foreground font-medium relative z-10 line-clamp-2">
                            {selectedManifest.descripcion_carga}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground relative z-10">
                            <MapPin className="h-3 w-3" />
                            <span>
                              {cleanRouteName(selectedManifest.ruta_nombre)}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-muted/20 border border-border rounded-lg p-4 flex flex-col items-center justify-center text-center gap-2">
                          {selectedDriverData.estado === "activo" ? (
                            <>
                              <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-1">
                                <CheckCircle2 className="h-5 w-5" />
                              </div>
                              <p className="text-sm font-bold text-emerald-500">
                                DISPONIBLE
                              </p>
                              <p className="text-[10px] text-muted-foreground">
                                Vehículo en patio listo para asignar.
                              </p>
                            </>
                          ) : selectedDriverData.estado === "en_ruta" ? (
                            <>
                              <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-1 animate-pulse">
                                <Navigation className="h-5 w-5" />
                              </div>
                              <p className="text-sm font-bold text-blue-500">
                                EN RUTA
                              </p>
                              <p className="text-[10px] text-muted-foreground">
                                Viaje en curso ({selectedDriverData.vehiculo})
                              </p>
                            </>
                          ) : (
                            <>
                              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-1">
                                <ParkingCircle className="h-5 w-5" />
                              </div>
                              <p className="text-sm font-bold text-muted-foreground">
                                SIN ASIGNACIÓN
                              </p>
                              <p className="text-[10px] text-muted-foreground">
                                No hay manifiesto activo registrado.
                              </p>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Telemetry (Mock) */}
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold mb-2">
                        Telemetría
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-card p-3 rounded-lg text-center border border-border">
                          <Gauge className="h-5 w-5 text-emerald-500 mx-auto mb-1" />
                          <span className="text-xl font-bold text-foreground">
                            {selectedDriverData.estado === "en_ruta"
                              ? "65"
                              : "0"}
                          </span>
                          <span className="text-[10px] text-muted-foreground block uppercase mt-1">
                            Velocidad km/h
                          </span>
                        </div>
                        <div className="bg-card p-3 rounded-lg text-center border border-border">
                          <Fuel className="h-5 w-5 text-orange-500 mx-auto mb-1" />
                          <span className="text-xl font-bold text-foreground">
                            78%
                          </span>
                          <span className="text-[10px] text-muted-foreground block uppercase mt-1">
                            Combustible
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Compliance Status */}
                    <div className="bg-card p-3 rounded-lg border border-border flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="h-4 w-4 text-emerald-500" />
                        <span className="text-xs text-muted-foreground font-medium">
                          Verificación LA/FT
                        </span>
                      </div>
                      <Badge
                        variant="success"
                        className="text-[10px] h-5 bg-emerald-500/20 text-emerald-600 border-0"
                      >
                        APROBADO
                      </Badge>
                    </div>

                    {/* Last Update */}
                    <LastUpdateTime />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Dialog>
=======
            
            {/* Monitor Header */}
            <div className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center">
                        <Activity className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h2 className="font-bold text-foreground tracking-wide">MONITOR DE FLOTA</h2>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Sistema en línea</span>
                            <span>|</span>
                            <span>{drivers.length} Unidades Totales</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex gap-6 mr-4">
                        <div className="text-right border-r border-border pr-6">
                            <p className="text-[10px] text-muted-foreground uppercase">Alertas Seguridad</p>
                            <p className={`text-sm font-bold ${stats.alerts > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                                {stats.alerts} Activas
                            </p>
                        </div>
                        <div className="text-right border-r border-border pr-6">
                            <p className="text-[10px] text-muted-foreground uppercase">Mantenimiento</p>
                            <p className="text-sm font-bold text-amber-500">{stats.maintenance} En Taller</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-muted-foreground uppercase">En Tránsito</p>
                            <p className="text-sm font-bold text-blue-500">{stats.activeDrivers} Vehículos</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setIsMonitorOpen(false)} className="text-muted-foreground hover:text-foreground">
                        <X className="h-6 w-6" />
                    </Button>
                </div>
            </div>

            {/* Monitor Body */}
            <div className="flex-1 flex overflow-hidden">
                
                {/* Sidebar List */}
                <div className="w-80 bg-card border-r border-border flex flex-col shrink-0 z-20">
                    <div className="p-4 border-b border-border">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <input 
                                type="text" 
                                placeholder="Buscar conductor o placa..." 
                                className="w-full bg-background border border-input rounded-lg py-2 pl-9 pr-4 text-sm text-foreground focus:outline-none focus:border-primary"
                                value={monitorSearch}
                                onChange={(e) => setMonitorSearch(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-muted">
                        {monitorDrivers.map(driver => (
                            <div 
                                key={driver.id}
                                onClick={() => setSelectedDriverId(driver.id)}
                                className={`p-4 border-b border-border cursor-pointer transition-colors hover:bg-muted/50 ${selectedDriverId === driver.id ? 'bg-muted border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className="font-bold text-foreground">{driver.vehiculo}</span>
                                    <Badge variant={driver.estado === 'en_ruta' ? 'default' : driver.estado === 'mantenimiento' ? 'destructive' : 'secondary'} className="text-[10px] h-5">
                                        {driver.estado === 'activo' ? 'DISPONIBLE' : driver.estado.toUpperCase()}
                                    </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">{driver.nombre}</p>
                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                    {driver.estado === 'en_ruta' ? (
                                        <span className="flex items-center gap-1 text-blue-500"><Truck className="h-3 w-3"/> En movimiento</span>
                                    ) : (
                                        <span className="flex items-center gap-1"><ParkingCircle className="h-3 w-3"/> En Parqueadero</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Map Area */}
                <div className="flex-1 relative bg-slate-900">
                    <FleetMap drivers={monitorDrivers} interactive={true} />
                    
                    {/* Selected Driver Overlay Panel */}
                    {selectedDriverData && (
                        <div className="absolute top-0 left-0 h-full w-80 bg-card/95 backdrop-blur-md border-r border-border shadow-2xl z-[500] animate-in slide-in-from-left-full duration-300 flex flex-col">
                            
                            {/* Panel Header */}
                            <div className="p-4 border-b border-border flex justify-between items-start bg-muted/30">
                                <div>
                                    <h3 className="font-bold text-foreground text-lg flex items-center gap-2">
                                        <Truck className="h-5 w-5 text-blue-500" />
                                        {selectedDriverData.vehiculo}
                                    </h3>
                                    <p className="text-xs text-muted-foreground mt-1">Ficha Técnica en Vivo</p>
                                </div>
                                <Button 
                                    size="icon" 
                                    variant="ghost" 
                                    className="h-6 w-6 text-muted-foreground hover:text-foreground rounded-full"
                                    onClick={() => setSelectedDriverId(null)}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                            
                            <div className="p-4 space-y-6 overflow-y-auto flex-1">
                                {/* Driver Info */}
                                <div className="flex items-center gap-3 pb-4 border-b border-border">
                                    <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                        {selectedDriverData.nombre.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-foreground">{selectedDriverData.nombre}</p>
                                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                            <Phone className="h-3 w-3"/> {selectedDriverData.telefono}
                                        </p>
                                    </div>
                                </div>

                                {/* Active Manifest / Status Card */}
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold mb-2">Operación Actual</p>
                                    {selectedManifest ? (
                                        <div className="bg-card border border-border rounded-lg p-3 space-y-2 relative overflow-hidden group shadow-sm">
                                            <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none"><QrCode className="w-16 h-16"/></div>
                                            <div className="flex justify-between items-start relative z-10">
                                                <Badge variant="outline" className="text-[10px] border-blue-500/30 text-blue-500 bg-blue-500/10">
                                                    {selectedManifest.numero_manifiesto}
                                                </Badge>
                                                <Badge 
                                                    variant="secondary" 
                                                    className={`text-[9px] ${
                                                        selectedManifest.estado === 'emitido' ? 'bg-amber-500/20 text-amber-500' :
                                                        selectedManifest.estado === 'en_transito' ? 'bg-blue-500/20 text-blue-500' :
                                                        'bg-muted text-muted-foreground'
                                                    }`}
                                                >
                                                    {selectedManifest.estado.toUpperCase().replace('_', ' ')}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-foreground font-medium relative z-10 line-clamp-2">{selectedManifest.descripcion_carga}</p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground relative z-10">
                                                <MapPin className="h-3 w-3" />
                                                <span>{cleanRouteName(selectedManifest.ruta_nombre)}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="bg-muted/20 border border-border rounded-lg p-4 flex flex-col items-center justify-center text-center gap-2">
                                            {selectedDriverData.estado === 'activo' ? (
                                                <>
                                                    <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-1">
                                                        <CheckCircle2 className="h-5 w-5" />
                                                    </div>
                                                    <p className="text-sm font-bold text-emerald-500">DISPONIBLE</p>
                                                    <p className="text-[10px] text-muted-foreground">Vehículo en patio listo para asignar.</p>
                                                </>
                                            ) : selectedDriverData.estado === 'en_ruta' ? (
                                                <>
                                                    <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-1 animate-pulse">
                                                        <Navigation className="h-5 w-5" />
                                                    </div>
                                                    <p className="text-sm font-bold text-blue-500">EN RUTA</p>
                                                    <p className="text-[10px] text-muted-foreground">Viaje en curso ({selectedDriverData.vehiculo})</p>
                                                </>
                                            ) : (
                                                <>
                                                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-1">
                                                        <ParkingCircle className="h-5 w-5" />
                                                    </div>
                                                    <p className="text-sm font-bold text-muted-foreground">SIN ASIGNACIÓN</p>
                                                    <p className="text-[10px] text-muted-foreground">No hay manifiesto activo registrado.</p>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Telemetry (Mock) */}
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold mb-2">Telemetría</p>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-card p-3 rounded-lg text-center border border-border">
                                            <Gauge className="h-5 w-5 text-emerald-500 mx-auto mb-1" />
                                            <span className="text-xl font-bold text-foreground">
                                                {selectedDriverData.estado === 'en_ruta' ? '65' : '0'}
                                            </span>
                                            <span className="text-[10px] text-muted-foreground block uppercase mt-1">Velocidad km/h</span>
                                        </div>
                                        <div className="bg-card p-3 rounded-lg text-center border border-border">
                                            <Fuel className="h-5 w-5 text-orange-500 mx-auto mb-1" />
                                            <span className="text-xl font-bold text-foreground">78%</span>
                                            <span className="text-[10px] text-muted-foreground block uppercase mt-1">Combustible</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Compliance Status */}
                                <div className="bg-card p-3 rounded-lg border border-border flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <ShieldAlert className="h-4 w-4 text-emerald-500" />
                                        <span className="text-xs text-muted-foreground font-medium">Verificación LA/FT</span>
                                    </div>
                                    <Badge variant="success" className="text-[10px] h-5 bg-emerald-500/20 text-emerald-600 border-0">APROBADO</Badge>
                                </div>
                                
                                {/* Last Update */}
                                <div className="text-[10px] text-muted-foreground text-center pt-4">
                                    Última actualización: {new Date().toLocaleTimeString()}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </Dialog>

>>>>>>> 9512943437e087233e544770178480df0f8c6177
    </div>
  );
}
