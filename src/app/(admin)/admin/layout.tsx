// src/app/(admin)/admin/layout.tsx
import Link from "next/link";
import {
  LayoutDashboard,
  LogOut,
  Building,
  CreditCard,
  Settings,
} from "lucide-react";
import { createSupabaseServerClient } from "../../../lib/supabase-server";

import { LogoFull } from "../../../components/ui/logo";
import { cn } from "../../../lib/utils";

// --- Helper component para la navegación ---
function AdminNavItem({
  href,
  icon,
  label,
  isActive,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 group text-slate-500 dark:text-slate-400 hover:text-[#0C4A6E] dark:hover:text-white",
        isActive
          ? "bg-[#0C4A6E]/10 dark:bg-white/10 text-[#0C4A6E] dark:text-white font-bold"
          : "hover:bg-[#0C4A6E]/5 dark:hover:bg-white/5",
      )}
    >
      <span className="shrink-0">{icon}</span>
      <span className="font-semibold tracking-wide text-sm">{label}</span>
    </Link>
  );
}

// --- Menú de Usuario para el Header ---
async function AdminUserMenu() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const userEmail = user?.email || "Superadmin";
  const userInitials = userEmail.charAt(0).toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <div className="text-right hidden md:block">
        <p className="text-sm font-bold leading-none text-slate-800 dark:text-white">
          {userEmail}
        </p>
        <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest mt-1">
          Superadmin
        </p>
      </div>
      <div className="h-9 w-9 rounded-full bg-red-600 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white dark:ring-slate-900">
        {userInitials}
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // En un layout real, se obtendría la ruta actual para el estado `isActive`
  // Por ahora, lo dejaremos simple.

  return (
    <div className="flex min-h-screen w-full bg-slate-50 dark:bg-slate-900 text-foreground">
      {/* --- Sidebar --- */}
      <aside className="fixed inset-y-0 left-0 z-10 w-64 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="flex h-20 items-center justify-center border-b border-slate-100 dark:border-slate-800 px-6 shrink-0">
          <Link href="/admin">
            <LogoFull className="scale-110" />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-8 px-4 text-sm font-medium space-y-2">
          <AdminNavItem
            href="/admin"
            icon={<LayoutDashboard className="h-5 w-5" />}
            label="Dashboard"
            isActive={true} // Simplificado por ahora
          />
          <AdminNavItem
            href="/admin/empresas"
            icon={<Building className="h-5 w-5" />}
            label="Empresas"
            isActive={false}
          />
          <AdminNavItem
            href="/admin/facturacion"
            icon={<CreditCard className="h-5 w-5" />}
            label="Facturación"
            isActive={false}
          />
          <AdminNavItem
            href="/admin/configuracion"
            icon={<Settings className="h-5 w-5" />}
            label="Configuración"
            isActive={false}
          />
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
          <Link
            href="/logout"
            className="flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      {/* --- Main Content --- */}
      <div className="flex flex-1 flex-col ml-64">
        <header className="sticky top-0 z-10 flex h-20 items-center justify-end gap-4 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 px-8 backdrop-blur-lg">
          <AdminUserMenu />
        </header>
        <main className="flex-1 p-10">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
