// src/app/(admin)/admin/page.tsx
import { Users, Building, DollarSign, UserPlus } from "lucide-react";
import Link from "next/link";
import { AdminTabs } from "../../../components/admin/AdminTabs";
import { Button } from "@/components/ui/button";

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Dashboard de Superadministrador
          </h1>
          <p className="text-muted-foreground mt-1">
            Una vista general de toda la plataforma Carga360.
          </p>
        </div>
        <Link href="/admin/usuarios/nuevo">
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Crear Usuario
          </Button>
        </Link>
      </div>

      {/* Grid de Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <StatCard title="Total de Empresas" value="1" icon={Building} />
        <StatCard title="Usuarios Activos" value="2" icon={Users} />
        <StatCard title="Ingresos Mensuales" value="$0" icon={DollarSign} />
      </div>

      {/* Tabs para mostrar Empresas y Usuarios */}
      <AdminTabs />
    </div>
  );
}
