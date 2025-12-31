"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "../../lib/link";
import {
  LayoutDashboard,
  Map as MapIcon,
  Truck,
  Users,
  LogOut,
  FileText,
  Package,
  Bell,
  Menu,
  X,
  Search,
  Wrench,
  Sparkles,
  Receipt,
  Coins,
  Wallet,
  ShieldAlert,
  ChevronDown,
  User,
  CreditCard,
  HelpCircle,
  FileSpreadsheet,
  Briefcase,
  Zap,
  Activity,
  BarChart2,
  Navigation,
  Send,
  FolderKanban,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { LogoFull } from "../../components/ui/logo";
import { cn } from "../../lib/utils";
import { NotificationMonitor } from "../../components/notifications/NotificationMonitor";
import {
  NotificationProvider,
  useNotifications,
} from "../../lib/contexts/NotificationContext";
import { ThemeToggle } from "../../components/ui/theme-toggle";

function NotificationBell() {
  const { unreadCount, notifications, markAllAsRead } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const bellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={bellRef} suppressHydrationWarning>
      <Button
        variant="ghost"
        size="icon"
        className="relative text-slate-600 dark:text-blue-100 hover:bg-slate-100 dark:hover:bg-white/10"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-[#0F172A] animate-pulse" />
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F172A] text-foreground shadow-2xl z-[100] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-slate-900">
            <h4 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-white">
              Notificaciones
            </h4>
            {notifications.length > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-[10px] text-[#0C4A6E] dark:text-blue-400 hover:underline font-black uppercase"
              >
                Limpiar
              </button>
            )}
          </div>
          <div className="max-h-[350px] overflow-y-auto scrollbar-thin scrollbar-thumb-muted">
            {notifications.length === 0 ? (
              <div className="p-10 text-center text-muted-foreground text-sm flex flex-col items-center gap-3">
                <Bell className="h-10 w-10 opacity-10" />
                <p className="font-medium">Sin novedades pendientes</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50 dark:divide-white/5">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors ${!notif.read ? "bg-blue-50/40 dark:bg-primary/5" : ""}`}
                  >
                    <div className="flex gap-3 items-start">
                      <div
                        className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${
                          notif.type === "error"
                            ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                            : notif.type === "warning"
                              ? "bg-amber-500"
                              : notif.type === "success"
                                ? "bg-emerald-500"
                                : "bg-blue-500"
                        }`}
                      />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-bold leading-tight">
                          {notif.title}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                          {notif.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function UserMenu({ email, initials }: { email: string; initials: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef} suppressHydrationWarning>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-white/10 p-2 rounded-r-lg transition-all group outline-none",
          isOpen
            ? "bg-slate-50 dark:bg-white/10"
            : "hover:bg-slate-50 dark:hover:bg-white/5",
        )}
      >
        <div className="text-right hidden md:block" suppressHydrationWarning>
          <p className="text-sm font-black leading-none text-slate-800 dark:text-white transition-colors">
            {email}
          </p>
          <p className="text-[10px] text-slate-500 dark:text-blue-200/80 font-bold uppercase tracking-widest mt-1">
            Administrador
          </p>
        </div>
        <div className="relative" suppressHydrationWarning>
          <div className="h-9 w-9 rounded-full bg-[#0C4A6E] flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white dark:ring-[#0F172A] shrink-0 uppercase transition-transform group-hover:scale-105">
            {initials}
          </div>
          <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 border-2 border-white dark:border-[#0F172A] rounded-full"></div>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-slate-400 dark:text-blue-200/70 transition-transform duration-300 hidden md:block ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-72 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0F172A] shadow-2xl z-[100] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="p-6 bg-gradient-to-br from-[#0C4A6E] to-[#073652] relative overflow-hidden">
            <div className="relative z-10 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-black text-xl border border-white/30">
                {initials}
              </div>
              <div className="overflow-hidden text-white">
                <p className="font-black text-sm truncate">{email}</p>
                <p className="text-blue-200 text-[10px] font-black uppercase tracking-widest">
                  Enterprise v2.0
                </p>
              </div>
            </div>
          </div>

          <div className="p-3 space-y-1">
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-200 transition-colors group"
              onClick={() => setIsOpen(false)}
            >
              <User className="h-4 w-4 text-[#0C4A6E] dark:text-blue-400" /> Mi
              Perfil
            </Link>
            <div className="my-1 border-t border-slate-100 dark:border-white/5"></div>
            <Link
              href="/logout"
              className="flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <LogOut className="h-4 w-4" /> Cerrar Sesión
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function DashboardLayoutContent({ children }: { children?: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [userInitials, setUserInitials] = useState<string>("");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsSidebarOpen(true);
      else setIsSidebarOpen(false);
    };

    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) {
      setUserEmail(storedEmail);
      setUserInitials(storedEmail.charAt(0).toUpperCase());
    } else {
      setUserEmail("Usuario");
      setUserInitials("U");
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground overflow-hidden relative font-sans transition-colors duration-500">
      <NotificationMonitor />

      {/* BACKGROUND ATMOSPHERE (Inspirado en tu referencia) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-background">
        {/* PAREJA 1: PETRÓLEO (Top Left) & NARANJA (Bottom Right) */}
        <div className="absolute -top-[15%] -left-[15%] w-[65%] h-[65%] bg-[#0C4A6E]/15 dark:bg-[#0C4A6E]/25 rounded-full blur-[140px] animate-orbit"></div>
        <div
          className="absolute -bottom-[20%] -right-[15%] w-[60%] h-[60%] bg-[#EB590C]/15 dark:bg-[#EB590C]/20 rounded-full blur-[160px] animate-orbit"
          style={{ animationDelay: "-12s" }}
        ></div>

        {/* PAREJA 2: NARANJA (Top Right) & PETRÓLEO (Bottom Left) */}
        <div className="absolute top-[5%] -right-[10%] w-[40%] h-[40%] bg-[#EB590C]/10 dark:bg-[#EB590C]/15 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div
          className="absolute bottom-[10%] -left-[10%] w-[45%] h-[45%] bg-[#0C4A6E]/10 dark:bg-[#0C4A6E]/15 rounded-full blur-[130px] animate-pulse-slow"
          style={{ animationDelay: "-5s" }}
        ></div>

        {/* ESFERA CENTRAL SUTIL */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-[#0C4A6E]/5 dark:bg-[#0C4A6E]/10 rounded-full blur-[100px]"></div>
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden animate-in fade-in duration-200"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 flex flex-col border-r border-slate-200 dark:border-white/10 transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-20 items-center justify-center border-b border-slate-100 dark:border-white/10 px-6 shrink-0">
          <Link
            href="/dashboard"
            className="block"
            onClick={() => window.innerWidth < 1024 && closeSidebar()}
          >
            <LogoFull className="scale-110" />
          </Link>
        </div>

        <div
          className="flex-1 overflow-y-auto py-8 px-4 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800"
          suppressHydrationWarning
        >
          <nav className="grid items-start px-2 text-sm font-medium space-y-1">
            <Link
              href="/dashboard"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
              className="group relative flex items-center gap-3 rounded-xl px-4 py-4 transition-all duration-300 bg-[#0C4A6E]/5 dark:bg-white/5 border border-transparent hover:border-[#0C4A6E]/30 mb-4 overflow-hidden"
            >
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-0 bg-[#EB590C] rounded-r-full group-hover:h-1/2 transition-all duration-300"></div>
              <LayoutDashboard className="h-5 w-5 text-[#0C4A6E] dark:text-blue-400 shrink-0" />
              <span className="font-black text-[#0C4A6E] dark:text-white uppercase tracking-[0.15em] text-xs">
                Dashboard
              </span>
            </Link>

            <div
              className="text-[10px] font-black text-slate-400 dark:text-white/20 uppercase tracking-[0.25em] mt-8 mb-4 pl-4"
              suppressHydrationWarning
            >
              Inteligencia
            </div>

            <Link
              href="/dashboard/assistant"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
              className="relative group flex items-center gap-3 rounded-2xl px-4 py-4 overflow-hidden transition-all duration-300 mb-6 border border-purple-500/10 bg-gradient-to-br from-purple-500/5 to-indigo-500/5 hover:shadow-xl hover:shadow-purple-500/5 dark:hover:from-purple-500/10"
            >
              <div className="relative shrink-0 p-2.5 bg-gradient-to-br from-[#0C4A6E] to-purple-800 rounded-xl shadow-lg transition-transform group-hover:scale-105">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div className="relative">
                <span className="text-xl font-black text-slate-900 dark:text-purple-50 tracking-tighter block leading-none">
                  Asistente AI
                </span>
              </div>
            </Link>

            <div
              className="text-[10px] font-black text-slate-400 dark:text-white/20 uppercase tracking-[0.25em] mt-8 mb-4 pl-4"
              suppressHydrationWarning
            >
              Operación
            </div>
            <NavItem
              href="/dashboard/manifests"
              icon={<FileText className="h-4 w-4" />}
              label="Manifiestos"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/remesas"
              icon={<Package className="h-4 w-4" />}
              label="Remesas"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/despachos"
              icon={<Send className="h-4 w-4" />}
              label="Despachos"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/costs"
              icon={<Coins className="h-4 w-4" />}
              label="Costos de Viaje"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/invoicing"
              icon={<Receipt className="h-4 w-4" />}
              label="Facturación DIAN"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/wallet"
              icon={<Wallet className="h-4 w-4" />}
              label="Cartera & Recaudo"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/hr"
              icon={<Briefcase className="h-4 w-4" />}
              label="Recursos Humanos"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/reportes"
              icon={<FileSpreadsheet className="h-4 w-4" />}
              label="Reportes & CSV"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />

            <div
              className="text-[10px] font-black text-slate-400 dark:text-white/20 uppercase tracking-[0.25em] mt-10 mb-4 pl-4"
              suppressHydrationWarning
            >
              Auditoría & Cumplimiento
            </div>
            <NavItem
              href="/dashboard/documents"
              icon={<FolderKanban className="h-4 w-4" />}
              label="Registro Documental"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />

            <div
              className="text-[10px] font-black text-slate-400 dark:text-white/20 uppercase tracking-[0.25em] mt-10 mb-4 pl-4"
              suppressHydrationWarning
            >
              Flota
            </div>
            <NavItem
              href="/dashboard/drivers"
              icon={<Users className="h-4 w-4" />}
              label="Conductores"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/vehicles"
              icon={<Truck className="h-4 w-4" />}
              label="Vehículos"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/routes"
              icon={<Navigation className="h-4 w-4" />}
              label="Rutas"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
            <NavItem
              href="/dashboard/maintenance"
              icon={<Wrench className="h-4 w-4" />}
              label="Mantenimiento"
              onClick={() => window.innerWidth < 1024 && closeSidebar()}
            />
          </nav>
        </div>

        <div
          className="p-6 border-t border-slate-100 dark:border-white/10 mt-auto bg-slate-50/50 dark:bg-slate-900/50"
          suppressHydrationWarning
        >
          <Link
            href="/logout"
            className="flex items-center gap-3 px-4 py-3 text-[11px] font-black rounded-xl text-red-600 hover:text-white hover:bg-red-600 transition-all group uppercase tracking-[0.2em] border border-red-500/40 bg-white dark:bg-transparent shadow-sm"
          >
            <LogOut className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      <div
        className={cn(
          "flex flex-1 flex-col transition-all duration-300 ease-in-out w-full relative z-10",
          isSidebarOpen ? "lg:pl-64" : "lg:pl-0",
        )}
        suppressHydrationWarning
      >
        <header className="sticky top-0 z-20 flex h-20 items-center gap-4 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0F172A]/80 px-6 lg:px-8 backdrop-blur-xl w-full shadow-sm transition-colors">
          <Button
            variant="ghost"
            size="icon"
            className="mr-2 lg:hidden text-slate-600 dark:text-white hover:text-[#0C4A6E]"
            onClick={toggleSidebar}
          >
            <Menu className="h-6 w-6" />
          </Button>

          <div className="lg:hidden flex-1 flex items-center">
            <LogoFull />
          </div>

          <div className="hidden lg:flex flex-1 max-w-lg relative group">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400 group-focus-within:text-[#0C4A6E] transition-colors" />
            <input
              type="text"
              placeholder="Consultar guías, conductores, facturas..."
              className="w-full h-10 pl-11 pr-4 rounded-2xl bg-slate-100/50 dark:bg-white/5 border border-transparent focus:bg-white focus:border-[#0C4A6E]/30 focus:ring-4 focus:ring-[#0C4A6E]/5 text-sm transition-all shadow-inner"
            />
          </div>

          <div className="hidden lg:block flex-1"></div>

          <div className="flex items-center gap-3 lg:gap-6">
            <ThemeToggle className="text-slate-500 dark:text-blue-200 hover:bg-slate-100 dark:hover:bg-white/10" />
            <NotificationBell />
            <UserMenu email={userEmail} initials={userInitials} />
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-10 overflow-x-hidden w-full relative">
          <div className="mx-auto w-full max-w-7xl relative z-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <NotificationProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </NotificationProvider>
  );
}

function NavItem({
  href,
  icon,
  label,
  onClick,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 group text-slate-500 dark:text-slate-400 hover:text-[#0C4A6E] dark:hover:text-white hover:bg-[#0C4A6E]/5 dark:hover:bg-white/5 relative overflow-hidden",
      )}
      suppressHydrationWarning
    >
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-0 bg-[#EB590C] rounded-r-full group-hover:h-1/2 transition-all duration-300"
        suppressHydrationWarning
      ></div>

      <span className="shrink-0 transition-all duration-200 group-hover:scale-110">
        {icon}
      </span>
      <span className="font-black tracking-[0.1em] text-[11px] uppercase">
        {label}
      </span>
    </Link>
  );
}
