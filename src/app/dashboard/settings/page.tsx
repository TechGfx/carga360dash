<<<<<<< HEAD
"use client";

import React, { useState, useEffect } from "react";
import {
  Building2,
  Save,
  BellRing,
  Users,
  Server,
  Loader2,
  CheckCircle2,
  Globe,
  Lock,
  RefreshCw,
  Settings as SettingsIcon,
  Laptop,
  ExternalLink,
  ShieldAlert,
=======

"use client";

import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Save, 
  ShieldCheck, 
  BellRing, 
  Users, 
  CreditCard, 
  Server, 
  Loader2, 
  CheckCircle2, 
  AlertTriangle,
  UploadCloud,
  Mail,
  Smartphone,
  Globe,
  Lock,
  RefreshCw,
  LogOut,
  Settings as SettingsIcon,
  Database,
  Copy,
  FileCode,
  Wrench,
  Laptop,
  ExternalLink,
  Wallet,
  ShieldAlert
>>>>>>> 9512943437e087233e544770178480df0f8c6177
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { useRouter } from "../../../lib/use-router";
import Link from "../../../lib/link";

// --- TYPES ---
interface CompanySettings {
  name: string;
  nit: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  website: string;
  legalRepresentative: string;
}

interface OperationalSettings {
  rndcUser: string;
  rndcPass: string;
  companyId: string;
  defaultRetention: number;
  defaultOriginCity: string;
  enableGPSIntegration: boolean;
}

interface NotificationSettings {
  soatAlertDays: number;
  licenseAlertDays: number;
  maintenanceAlertKm: number;
  emailNotifications: boolean;
}

export default function SettingsPage() {
  const router = useRouter();
<<<<<<< HEAD
  const [activeTab, setActiveTab] = useState<
    "company" | "operation" | "notifications" | "users" | "system"
  >("company");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isTestingRNDC, setIsTestingRNDC] = useState(false);
  const [rndcStatus, setRndcStatus] = useState<"unknown" | "success" | "error">(
    "unknown",
  );

  // Notification Permission State
  const [browserPermission, setBrowserPermission] =
    useState<NotificationPermission>("default");
=======
  const [activeTab, setActiveTab] = useState<'company' | 'operation' | 'notifications' | 'database' | 'users' | 'system'>('company');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isTestingRNDC, setIsTestingRNDC] = useState(false);
  const [rndcStatus, setRndcStatus] = useState<'unknown' | 'success' | 'error'>('unknown');
  
  // Notification Permission State
  const [browserPermission, setBrowserPermission] = useState<NotificationPermission>('default');
>>>>>>> 9512943437e087233e544770178480df0f8c6177

  // --- STATE ---
  const [company, setCompany] = useState<CompanySettings>({
    name: "TRANSPORTES CARGA360 S.A.S.",
    nit: "900.123.456-7",
    address: "Zona Franca Bodega 45",
    city: "Medellín - Antioquia",
    phone: "(604) 444-5566",
    email: "operaciones@carga360.com",
    website: "www.carga360.com",
<<<<<<< HEAD
    legalRepresentative: "Carlos Gerente",
=======
    legalRepresentative: "Carlos Gerente"
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  });

  const [operation, setOperation] = useState<OperationalSettings>({
    rndcUser: "USER_RNDC_889",
    rndcPass: "••••••••",
    companyId: "890900123",
    defaultRetention: 1,
    defaultOriginCity: "Medellín",
<<<<<<< HEAD
    enableGPSIntegration: true,
=======
    enableGPSIntegration: true
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  });

  const [notifications, setNotifications] = useState<NotificationSettings>({
    soatAlertDays: 15,
    licenseAlertDays: 30,
    maintenanceAlertKm: 5000,
<<<<<<< HEAD
    emailNotifications: true,
=======
    emailNotifications: true
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  });

  // --- EFFECT: LOAD SETTINGS ---
  useEffect(() => {
<<<<<<< HEAD
    if (typeof window !== "undefined") {
      // Load Browser Permission
      if ("Notification" in window) {
        setBrowserPermission(Notification.permission);
      }

      // Load Saved Notification Settings
      const savedNotifs = localStorage.getItem(
        "carga360_settings_notifications",
      );
      if (savedNotifs) {
        try {
          setNotifications(JSON.parse(savedNotifs));
        } catch (e) {
          console.error("Error loading settings", e);
        }
      }
    }
  }, []);

  const requestBrowserPermission = async () => {
    if (!("Notification" in window)) {
      alert("Este navegador no soporta notificaciones de escritorio.");
      return;
    }

    const permission = await Notification.requestPermission();
    setBrowserPermission(permission);

    if (permission === "granted") {
      new Notification("Carga360", {
        body: "Notificaciones activadas correctamente.",
      });
    }
  };

=======
      if (typeof window !== 'undefined') {
          // Load Browser Permission
          if ('Notification' in window) {
              setBrowserPermission(Notification.permission);
          }

          // Load Saved Notification Settings
          const savedNotifs = localStorage.getItem('carga360_settings_notifications');
          if (savedNotifs) {
              try {
                  setNotifications(JSON.parse(savedNotifs));
              } catch(e) { console.error("Error loading settings", e); }
          }
      }
  }, []);

  const requestBrowserPermission = async () => {
      if (!('Notification' in window)) {
          alert("Este navegador no soporta notificaciones de escritorio.");
          return;
      }
      
      const permission = await Notification.requestPermission();
      setBrowserPermission(permission);
      
      if (permission === 'granted') {
          new Notification("Carga360", { body: "Notificaciones activadas correctamente." });
      }
  };

  // --- SQL SCRIPTS ---
  const sqlFixRelations = `
-- CORRECCION ERROR PGRST201 (Relaciones Ambiguas)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.table_constraints WHERE constraint_name = 'fk_mantenimiento_vehiculo') THEN
    ALTER TABLE mantenimientos DROP CONSTRAINT fk_mantenimiento_vehiculo;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.table_constraints WHERE constraint_name = 'mantenimientos_vehiculo_id_fkey') THEN
    ALTER TABLE mantenimientos ADD CONSTRAINT mantenimientos_vehiculo_id_fkey FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE CASCADE;
  END IF;
END $$;
`;

const sqlComplianceScript = `
-- =============================================
-- MODULO COMPLIANCE / SARLAFT (Solo tabla)
-- =============================================
create table if not exists compliance_checks (
  id uuid default gen_random_uuid() primary key,
  entity_type text check (entity_type in ('conductor', 'vehiculo', 'cliente', 'proveedor')),
  entity_id text, 
  entity_name text,
  entity_doc text,
  check_date timestamp with time zone default now(),
  risk_level text check (risk_level in ('bajo', 'medio', 'alto', 'critico')),
  status text check (status in ('aprobado', 'rechazado', 'pendiente_revision')),
  lists_checked text[], 
  matches_found text,
  reviewer_name text,
  proof_file text
);
alter table compliance_checks enable row level security;
create policy "Acceso Compliance" on compliance_checks for all using (true) with check (true);
`;

  const sqlScript = `
-- =================================================================
-- SCRIPT DE INSTALACIÓN: SOLO MÓDULO RRHH (NUEVO)
-- Ejecutar solo si ya existen las tablas básicas (vehiculos, etc)
-- =================================================================

-- 1. TABLA EMPLEADOS
create table if not exists empleados (
  id uuid default gen_random_uuid() primary key,
  nombre text not null,
  cedula text not null unique,
  cargo text,
  salario_base numeric,
  tipo_contrato text,
  fecha_ingreso date,
  email text,
  estado text default 'activo',
  created_at timestamp with time zone default now()
);

-- 2. TABLA NOMINA
create table if not exists nomina (
  id uuid default gen_random_uuid() primary key,
  empleado_id uuid references empleados(id),
  periodo text, -- YYYY-MM
  devengado numeric,
  deducciones numeric,
  neto_pagar numeric,
  estado text check (estado in ('borrador', 'liquidado', 'emitido_dian')),
  cune text,
  fecha_emision timestamp with time zone,
  created_at timestamp with time zone default now()
);

-- 3. POLÍTICAS DE SEGURIDAD (RLS)
alter table empleados enable row level security; 
create policy "Acceso Empleados" on empleados for all using (true) with check (true);

alter table nomina enable row level security; 
create policy "Acceso Nomina" on nomina for all using (true) with check (true);

-- Fin del Script RRHH
`;

>>>>>>> 9512943437e087233e544770178480df0f8c6177
  // --- HANDLERS ---
  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
<<<<<<< HEAD
    localStorage.setItem(
      "carga360_settings_notifications",
      JSON.stringify(notifications),
    );
    await new Promise((resolve) => setTimeout(resolve, 1000));
=======
    localStorage.setItem('carga360_settings_notifications', JSON.stringify(notifications));
    await new Promise(resolve => setTimeout(resolve, 1000));
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const testRNDCConnection = async () => {
    setIsTestingRNDC(true);
<<<<<<< HEAD
    setRndcStatus("unknown");
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsTestingRNDC(false);
    setRndcStatus("success");
  };

  const TabButton = ({
    id,
    label,
    icon: Icon,
  }: {
    id: typeof activeTab;
    label: string;
    icon: any;
  }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium transition-all rounded-lg mb-1 ${
        activeTab === id
          ? "bg-primary/10 text-primary shadow-sm"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <Icon
        className={`h-4 w-4 ${activeTab === id ? "text-primary" : "text-muted-foreground"}`}
      />
=======
    setRndcStatus('unknown');
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsTestingRNDC(false);
    setRndcStatus('success');
  };

  const copyToClipboard = (text: string) => {
      navigator.clipboard.writeText(text);
      alert("Script SQL copiado. Pégalo en el SQL Editor de Supabase y ejecútalo.");
  };

  const TabButton = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium transition-all rounded-lg mb-1 ${
        activeTab === id 
          ? "bg-primary/10 text-primary shadow-sm" 
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <Icon className={`h-4 w-4 ${activeTab === id ? "text-primary" : "text-muted-foreground"}`} />
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      {label}
    </button>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
<<<<<<< HEAD
=======
      
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <SettingsIcon className="h-8 w-8 text-primary" />
            Configuración Maestra
          </h2>
          <p className="text-muted-foreground mt-1">
            Parámetros globales y estructura de datos.
          </p>
        </div>
<<<<<<< HEAD

        <div className="flex items-center gap-3">
          {saveSuccess && (
            <span className="text-sm text-emerald-600 font-medium flex items-center gap-1 animate-in slide-in-from-right-2">
              <CheckCircle2 className="h-4 w-4" /> Guardado
            </span>
          )}
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="min-w-[140px] shadow-lg shadow-primary/20"
          >
            {isSaving ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            Guardar Cambios
          </Button>
=======
        
        <div className="flex items-center gap-3">
            {saveSuccess && (
                <span className="text-sm text-emerald-600 font-medium flex items-center gap-1 animate-in slide-in-from-right-2">
                    <CheckCircle2 className="h-4 w-4" /> Guardado
                </span>
            )}
            <Button onClick={handleSave} disabled={isSaving} className="min-w-[140px] shadow-lg shadow-primary/20">
                {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Guardar Cambios
            </Button>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
<<<<<<< HEAD
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-1">
          <div className="bg-card rounded-xl border shadow-sm p-2">
            <div className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-widest">
              General
            </div>
            <TabButton id="company" label="Empresa" icon={Building2} />
            <TabButton id="operation" label="RNDC / Operación" icon={Server} />
            <TabButton id="notifications" label="Alertas" icon={BellRing} />

            <div className="px-4 py-3 mt-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
              Técnico
            </div>
            <TabButton id="users" label="Usuarios" icon={Users} />
            <TabButton id="system" label="Sistema" icon={RefreshCw} />
=======
        
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-1">
          <div className="bg-card rounded-xl border shadow-sm p-2">
              <div className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-widest">General</div>
              <TabButton id="company" label="Empresa" icon={Building2} />
              <TabButton id="operation" label="RNDC / Operación" icon={Server} />
              <TabButton id="notifications" label="Alertas" icon={BellRing} />
              
              <div className="px-4 py-3 mt-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">Técnico</div>
              <TabButton id="database" label="Base de Datos (SQL)" icon={Database} />
              <TabButton id="users" label="Usuarios" icon={Users} />
              <TabButton id="system" label="Sistema" icon={RefreshCw} />
>>>>>>> 9512943437e087233e544770178480df0f8c6177
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-9 space-y-6">
<<<<<<< HEAD
          {/* TAB: COMPANY */}
          {activeTab === "company" && (
            <div className="bg-card rounded-xl border shadow-sm p-6 space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" /> Información
                  Corporativa
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Razón Social</label>
                  <input
                    value={company.name}
                    onChange={(e) =>
                      setCompany({ ...company, name: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">NIT</label>
                  <input
                    value={company.nit}
                    onChange={(e) =>
                      setCompany({ ...company, nit: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-medium">Dirección</label>
                  <input
                    value={company.address}
                    onChange={(e) =>
                      setCompany({ ...company, address: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB: OPERATION */}
          {activeTab === "operation" && (
            <div className="bg-card rounded-xl border shadow-sm p-6 space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-blue-900">
                    <Server className="h-5 w-5 text-blue-600" /> Integración
                    RNDC
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Configuración Webservice Ministerio de Transporte.
                  </p>
                </div>
                <Badge
                  variant={rndcStatus === "success" ? "success" : "neutral"}
                >
                  {rndcStatus === "success" ? "Conectado" : "Sin Verificar"}
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Usuario</label>
                  <input
                    value={operation.rndcUser}
                    onChange={(e) =>
                      setOperation({ ...operation, rndcUser: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contraseña</label>
                  <input
                    type="password"
                    value={operation.rndcPass}
                    onChange={(e) =>
                      setOperation({ ...operation, rndcPass: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <Button
                  type="button"
                  onClick={testRNDCConnection}
                  disabled={isTestingRNDC}
                  variant="outline"
                  className="w-full"
                >
                  {isTestingRNDC ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Server className="mr-2 h-4 w-4" />
                  )}{" "}
                  Probar Conexión
                </Button>
              </div>
            </div>
          )}

          {/* TAB: NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="bg-card rounded-xl border shadow-sm p-6 space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <BellRing className="h-5 w-5 text-primary" /> Configuración de
                  Alertas
                </h3>
              </div>

              {/* BROWSER NOTIFICATIONS */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-200 p-2 rounded-full text-blue-700">
                    <Laptop className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900">
                      Notificaciones de Escritorio
                    </h4>
                    <p className="text-sm text-blue-700">
                      Recibe alertas sobre vencimientos de SOAT, Tecnomecánica y
                      Manifiestos aunque no estés viendo la página.
                    </p>
                  </div>
                </div>
                <div>
                  {browserPermission === "granted" ? (
                    <Badge
                      variant="success"
                      className="flex items-center gap-1 h-8 px-3"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Activas
                    </Badge>
                  ) : browserPermission === "denied" ? (
                    <Badge variant="destructive" className="h-8 px-3">
                      Bloqueadas
                    </Badge>
                  ) : (
                    <Button
                      size="sm"
                      onClick={requestBrowserPermission}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Activar Ahora
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h4 className="font-medium text-muted-foreground text-sm uppercase tracking-wide">
                  Umbrales de Alerta
                </h4>
                <div className="flex justify-between items-center p-3 border rounded bg-white">
                  <span className="text-sm font-medium text-slate-700">
                    Alerta Vencimiento SOAT (Días antes)
                  </span>
                  <input
                    type="number"
                    className="w-24 h-9 border border-slate-300 rounded px-2 text-sm text-right bg-white text-slate-900 focus:outline-none focus:border-primary"
                    value={notifications.soatAlertDays}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        soatAlertDays: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="flex justify-between items-center p-3 border rounded bg-white">
                  <span className="text-sm font-medium text-slate-700">
                    Alerta Vencimiento Licencias (Días antes)
                  </span>
                  <input
                    type="number"
                    className="w-24 h-9 border border-slate-300 rounded px-2 text-sm text-right bg-white text-slate-900 focus:outline-none focus:border-primary"
                    value={notifications.licenseAlertDays}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        licenseAlertDays: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB: SYSTEM */}
          {activeTab === "system" && (
            <div className="bg-card rounded-xl border shadow-sm p-6 space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <RefreshCw className="h-5 w-5 text-primary" /> Sistema y
                  Enlaces Públicos
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Accesos directos a portales externos y estado del sistema.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 flex flex-col justify-between hover:bg-slate-50 transition-colors">
                  <div>
                    <h4 className="font-semibold flex items-center gap-2">
                      <Globe className="h-4 w-4 text-blue-600" /> Portal de
                      Rastreo
                    </h4>
                    <p className="text-xs text-muted-foreground mt-2">
                      Página pública para que los clientes consulten el estado
                      de sus envíos mediante número de guía.
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded">
                      /tracking
                    </span>
                    <Link href="/tracking" target="_blank">
                      <Button size="sm" variant="outline" className="gap-2">
                        Abrir <ExternalLink className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="border rounded-lg p-4 flex flex-col justify-between hover:bg-slate-50 transition-colors">
                  <div>
                    <h4 className="font-semibold flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 text-amber-600" /> Módulo
                      LA/FT
                    </h4>
                    <p className="text-xs text-muted-foreground mt-2">
                      Módulo especializado para la gestión y consulta de listas
                      restrictivas y cumplimiento normativo (LA/FT).
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded">
                      /dashboard/compliance
                    </span>
                    <Link href="/dashboard/compliance">
                      <Button size="sm" variant="outline" className="gap-2">
                        Ir al Módulo <ExternalLink className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: USERS */}
          {activeTab === "users" && (
            <div className="bg-card rounded-xl border shadow-sm p-6 flex flex-col items-center justify-center text-center h-64 animate-in slide-in-from-right-4 duration-300">
              <div className="h-12 w-12 bg-muted rounded-full flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="font-semibold">Área Restringida</h3>
              <p className="text-sm text-muted-foreground max-w-sm mt-2">
                Esta sección requiere permisos de super-administrador.
              </p>
            </div>
          )}
=======
            
            {/* TAB: COMPANY */}
            {activeTab === 'company' && (
                <div className="bg-card rounded-xl border shadow-sm p-6 space-y-8 animate-in slide-in-from-right-4 duration-300">
                    <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Building2 className="h-5 w-5 text-primary" /> Información Corporativa
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Razón Social</label>
                            <input value={company.name} onChange={(e) => setCompany({...company, name: e.target.value})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">NIT</label>
                            <input value={company.nit} onChange={(e) => setCompany({...company, nit: e.target.value})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        </div>
                        <div className="col-span-2 space-y-2">
                            <label className="text-sm font-medium">Dirección</label>
                            <input value={company.address} onChange={(e) => setCompany({...company, address: e.target.value})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: OPERATION */}
            {activeTab === 'operation' && (
                <div className="bg-card rounded-xl border shadow-sm p-6 space-y-6 animate-in slide-in-from-right-4 duration-300">
                    <div className="flex items-start justify-between">
                         <div>
                            <h3 className="text-lg font-semibold flex items-center gap-2 text-blue-900">
                                <Server className="h-5 w-5 text-blue-600" /> Integración RNDC
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">Configuración Webservice Ministerio de Transporte.</p>
                        </div>
                        <Badge variant={rndcStatus === 'success' ? 'success' : 'neutral'}>
                            {rndcStatus === 'success' ? 'Conectado' : 'Sin Verificar'}
                        </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Usuario</label>
                            <input value={operation.rndcUser} onChange={(e) => setOperation({...operation, rndcUser: e.target.value})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Contraseña</label>
                            <input type="password" value={operation.rndcPass} onChange={(e) => setOperation({...operation, rndcPass: e.target.value})} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                        </div>
                        <Button type="button" onClick={testRNDCConnection} disabled={isTestingRNDC} variant="outline" className="w-full">
                            {isTestingRNDC ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Server className="mr-2 h-4 w-4" />} Probar Conexión
                        </Button>
                    </div>
                </div>
            )}

            {/* TAB: NOTIFICATIONS */}
            {activeTab === 'notifications' && (
                <div className="bg-card rounded-xl border shadow-sm p-6 space-y-6 animate-in slide-in-from-right-4 duration-300">
                     <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <BellRing className="h-5 w-5 text-primary" /> Configuración de Alertas
                        </h3>
                    </div>
                    
                    {/* BROWSER NOTIFICATIONS */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-start gap-3">
                            <div className="bg-blue-200 p-2 rounded-full text-blue-700">
                                <Laptop className="h-5 w-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-blue-900">Notificaciones de Escritorio</h4>
                                <p className="text-sm text-blue-700">Recibe alertas sobre vencimientos de SOAT, Tecnomecánica y Manifiestos aunque no estés viendo la página.</p>
                            </div>
                        </div>
                        <div>
                            {browserPermission === 'granted' ? (
                                <Badge variant="success" className="flex items-center gap-1 h-8 px-3">
                                    <CheckCircle2 className="h-4 w-4" /> Activas
                                </Badge>
                            ) : browserPermission === 'denied' ? (
                                <Badge variant="destructive" className="h-8 px-3">Bloqueadas</Badge>
                            ) : (
                                <Button size="sm" onClick={requestBrowserPermission} className="bg-blue-600 hover:bg-blue-700">
                                    Activar Ahora
                                </Button>
                            )}
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t">
                        <h4 className="font-medium text-muted-foreground text-sm uppercase tracking-wide">Umbrales de Alerta</h4>
                        <div className="flex justify-between items-center p-3 border rounded bg-white">
                            <span className="text-sm font-medium text-slate-700">Alerta Vencimiento SOAT (Días antes)</span>
                            <input 
                                type="number" 
                                className="w-24 h-9 border border-slate-300 rounded px-2 text-sm text-right bg-white text-slate-900 focus:outline-none focus:border-primary" 
                                value={notifications.soatAlertDays} 
                                onChange={(e) => setNotifications({...notifications, soatAlertDays: parseInt(e.target.value)})} 
                            />
                        </div>
                        <div className="flex justify-between items-center p-3 border rounded bg-white">
                            <span className="text-sm font-medium text-slate-700">Alerta Vencimiento Licencias (Días antes)</span>
                            <input 
                                type="number" 
                                className="w-24 h-9 border border-slate-300 rounded px-2 text-sm text-right bg-white text-slate-900 focus:outline-none focus:border-primary" 
                                value={notifications.licenseAlertDays} 
                                onChange={(e) => setNotifications({...notifications, licenseAlertDays: parseInt(e.target.value)})} 
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: DATABASE (CRITICAL) */}
            {activeTab === 'database' && (
                <div className="bg-card rounded-xl border shadow-sm p-6 space-y-6 animate-in slide-in-from-right-4 duration-300">
                    <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Database className="h-5 w-5 text-primary" /> Utilidades SQL
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            Herramientas de reparación y configuración.
                        </p>
                    </div>
                    
                    {/* Botón de Fix Rápido para PGRST201 */}
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                         <h4 className="font-bold text-amber-800 flex items-center gap-2 mb-2">
                            <Wrench className="h-4 w-4" /> Solución Error de Relaciones (PGRST201)
                         </h4>
                         <p className="text-sm text-amber-700 mb-3">
                            Si ves el error <strong>"Could not embed because more than one relationship was found"</strong> al crear mantenimientos o vehículos, usa este script para limpiar las relaciones duplicadas.
                         </p>
                         <div className="flex gap-2">
                             <Button 
                                size="sm" 
                                className="bg-amber-600 hover:bg-amber-700 text-white border-0"
                                onClick={() => copyToClipboard(sqlFixRelations)}
                             >
                                <Copy className="mr-2 h-3 w-3" /> Copiar SQL de Reparación
                             </Button>
                         </div>
                    </div>

                    {/* SCRIPT COMPLIANCE */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                         <h4 className="font-bold text-blue-800 flex items-center gap-2 mb-2">
                            <ShieldAlert className="h-4 w-4" /> Actualizar Módulo LA/FT (Compliance)
                         </h4>
                         <p className="text-sm text-blue-700 mb-3">
                            Si ya tienes la base de datos pero falta la tabla de riesgos, usa este script ligero.
                         </p>
                         <div className="flex gap-2">
                             <Button 
                                size="sm" 
                                className="bg-blue-600 hover:bg-blue-700 text-white border-0"
                                onClick={() => copyToClipboard(sqlComplianceScript)}
                             >
                                <Copy className="mr-2 h-3 w-3" /> Copiar Script LA/FT
                             </Button>
                         </div>
                    </div>

                    <div className="mt-6">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-bold text-emerald-700">Script Nuevo Módulo RRHH (Solo Empleados y Nómina)</h4>
                            <Button 
                                variant="default" 
                                size="sm" 
                                className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700 shadow-md"
                                onClick={() => copyToClipboard(sqlScript)}
                            >
                                <Copy className="mr-2 h-3 w-3" /> COPIAR SCRIPT RRHH
                            </Button>
                        </div>
                        <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 h-96 overflow-hidden relative shadow-inner">
                            <pre className="text-[10px] text-green-400 font-mono leading-relaxed h-full overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 p-2">
                                {sqlScript}
                            </pre>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 text-center">
                            Este script solo crea las tablas <strong>empleados</strong> y <strong>nomina</strong>. Seguro para ejecutar si ya tienes las demás tablas.
                        </p>
                    </div>
                </div>
            )}

            {/* TAB: SYSTEM */}
            {activeTab === 'system' && (
                <div className="bg-card rounded-xl border shadow-sm p-6 space-y-6 animate-in slide-in-from-right-4 duration-300">
                    <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <RefreshCw className="h-5 w-5 text-primary" /> Sistema y Enlaces Públicos
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            Accesos directos a portales externos y estado del sistema.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border rounded-lg p-4 flex flex-col justify-between hover:bg-slate-50 transition-colors">
                            <div>
                                <h4 className="font-semibold flex items-center gap-2">
                                    <Globe className="h-4 w-4 text-blue-600" /> Portal de Rastreo
                                </h4>
                                <p className="text-xs text-muted-foreground mt-2">
                                    Página pública para que los clientes consulten el estado de sus envíos mediante número de guía.
                                </p>
                            </div>
                            <div className="mt-4 pt-4 border-t flex items-center justify-between">
                                <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded">/tracking</span>
                                <Link href="/tracking" target="_blank">
                                    <Button size="sm" variant="outline" className="gap-2">
                                        Abrir <ExternalLink className="h-3 w-3" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: USERS */}
            {activeTab === 'users' && (
                <div className="bg-card rounded-xl border shadow-sm p-6 flex flex-col items-center justify-center text-center h-64 animate-in slide-in-from-right-4 duration-300">
                    <div className="h-12 w-12 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Lock className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold">Área Restringida</h3>
                    <p className="text-sm text-muted-foreground max-w-sm mt-2">
                        Esta sección requiere permisos de super-administrador.
                    </p>
                </div>
            )}

>>>>>>> 9512943437e087233e544770178480df0f8c6177
        </div>
      </div>
    </div>
  );
}
