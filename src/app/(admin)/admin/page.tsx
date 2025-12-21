// src/app/(admin)/admin/page.tsx
import { Suspense } from "react";
import { Users, Building, DollarSign, Loader2 } from "lucide-react";
import { TenantList } from "../../../components/admin/TenantList";

// Componente para las tarjetas de estadísticas
function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
}) {
  return (
    <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex items-center gap-6 shadow-sm">
      <div className="p-4 bg-primary/10 text-primary rounded-xl">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard de Superadministrador</h1>
      <p className="text-muted-foreground mt-1">
        Una vista general de toda la plataforma Carga360.
      </p>

      {/* Grid de Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <StatCard title="Total de Empresas" value="1" icon={Building} />
        <StatCard title="Usuarios Activos" value="2" icon={Users} />
        <StatCard title="Ingresos Mensuales" value="$0" icon={DollarSign} />
      </div>

      {/* Suspense para la carga de la tabla de tenants */}
      <Suspense
        fallback={
          <div className="mt-8 flex items-center justify-center h-64 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        }
      >
        <TenantList />
      </Suspense>
    </div>
  );
}
