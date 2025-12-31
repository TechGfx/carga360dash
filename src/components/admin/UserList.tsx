"use client";

import { UserPlus, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "../../lib/supabase";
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

interface UserTenant {
  id: string;
  role: string;
  updated_at: string;
  nombre: string;
  email: string;
  tenants: {
    id: string;
    name: string;
    subdomain: string;
  };
  // Datos de Auth
  auth_email?: string;
  display_name?: string;
}

export function UserList() {
  const [users, setUsers] = useState<UserTenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const supabase = createClient();

        // 1. Obtener usuarios de profiles con sus tenants
        const { data: profiles, error: profilesError } = await supabase
          .from("profiles")
          .select(
            `
            id,
            role,
            updated_at,
            tenants!inner (
              id,
              name,
              subdomain
            )
          `,
          )
          .order("updated_at", { ascending: false });

        if (profilesError) throw profilesError;

        // 2. Obtener datos de Auth para cada usuario
        // Necesitas hacer esto a través de una API route porque el cliente no tiene acceso al Admin API
        const response = await fetch("/api/admin/users/auth-details", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userIds: profiles?.map((p) => p.id) || [],
          }),
        });

        const { authUsers } = await response.json();

        // 3. Combinar datos de profiles con datos de Auth
        const usersWithAuthData = profiles?.map((profile) => {
          const authUser = authUsers?.find((au: any) => au.id === profile.id);
          return {
            ...profile,
            tenants: Array.isArray(profile.tenants)
              ? profile.tenants[0]
              : profile.tenants,
            auth_email: authUser?.email,
            display_name:
              authUser?.user_metadata?.full_name ||
              authUser?.user_metadata?.display_name ||
              "Sin nombre",
          };
        }) as UserTenant[];

        setUsers(usersWithAuthData || []);
      } catch (err: any) {
        setError(err.message);
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <p className="text-red-500">Error al cargar los usuarios: {error}</p>
      </div>
    );
  }

  return (
    <div className="mt-8 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
      <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Usuarios Registrados
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Gestiona todos los usuarios y sus asignaciones a empresas.
          </p>
        </div>
        <Link href="/admin/usuarios/nuevo">
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Añadir Usuario
          </Button>
        </Link>
      </div>
      <div className="p-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">Usuario</TableHead>
              <TableHead className="w-[300px]">Empresa</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead className="text-right">Última Actualización</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users && users.length > 0 ? (
              users.map((user) => (
                <TableRow
                  key={user.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{user.display_name}</span>
                      <span className="text-xs text-muted-foreground">
                        {user.auth_email}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{user.tenants.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {user.tenants.subdomain}.carga360.com
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {user.role === "admin" ? (
                      <Badge variant="default">Admin</Badge>
                    ) : (
                      <Badge variant="secondary">Member</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground text-sm">
                    {format(new Date(user.updated_at), "dd MMM, yyyy")}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  Aún no se han creado usuarios.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
