// src/components/admin/TenantList.tsx
import { Building, PlusCircle } from "lucide-react";
import Link from "next/link";
import { createSupabaseServerClient } from "../../lib/supabase-server";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { format } from "date-fns";

// Hacemos que el componente sea asíncrono para poder hacer fetching de datos del lado del servidor.
export async function TenantList() {
  const supabase = await createSupabaseServerClient();

  // Como Superadmin, tu RLS te permite ver todos los tenants.
  const { data: tenants, error } = await supabase
    .from("tenants")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return <p className="text-red-500">Error al cargar las empresas: {error.message}</p>;
  }

  return (
    <div className="mt-8 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
      <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Building className="h-5 w-5" />
            Empresas Registradas
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Gestiona todas las empresas (tenants) de la plataforma.
          </p>
        </div>
        <Link href="/admin/empresas/nueva">
          <Button>
            <PlusCircle className="h-4 w-4 mr-2" />
            Añadir Empresa
          </Button>
        </Link>
      </div>
      <div className="p-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[300px]">Nombre de la Empresa</TableHead>
              <TableHead>Subdominio</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Fecha de Registro</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tenants.map((tenant) => (
              <TableRow key={tenant.id} className="hover:bg-slate-50 dark:hover:bg-slate-900">
                <TableCell className="font-medium">{tenant.name}</TableCell>
                <TableCell className="font-mono text-xs">{tenant.subdomain}.carga360.com</TableCell>
                <TableCell>
                  <Badge variant="success">Activa</Badge>
                </TableCell>
                <TableCell className="text-right text-muted-foreground text-sm">
                  {format(new Date(tenant.created_at!), "dd MMM, yyyy")}
                </TableCell>
              </TableRow>
            ))}
             {tenants.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        Aún no se han creado empresas.
                    </TableCell>
                </TableRow>
             )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
