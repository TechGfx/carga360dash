"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building, Loader2 } from "lucide-react";
import { createTenant } from "@/app/actions/admin/tenants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function CreateTenantForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    subdomain: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const result = await createTenant(formData);

      if (result.success) {
        // Redirigir al admin con mensaje de éxito
        router.push("/admin?success=tenant_created");
        router.refresh();
      } else {
        setError(result.error || "Error al crear la empresa");
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Error inesperado al crear la empresa");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubdomainChange = (value: string) => {
    // Convertir a minúsculas y remover caracteres no permitidos
    const cleaned = value.toLowerCase().replace(/[^a-z0-9-]/g, "");
    setFormData({ ...formData, subdomain: cleaned });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building className="h-5 w-5" />
          Crear Nueva Empresa
        </CardTitle>
        <CardDescription>
          Registra una nueva empresa en la plataforma. Los usuarios podrán ser
          asignados a esta empresa posteriormente.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="name">
              Nombre de la Empresa <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Ej: Transportes ABC S.A.S."
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              disabled={isLoading}
            />
            <p className="text-xs text-muted-foreground">
              El nombre completo de la empresa
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subdomain">
              Subdominio <span className="text-red-500">*</span>
            </Label>
            <div className="flex items-center gap-2">
              <Input
                id="subdomain"
                type="text"
                placeholder="empresa-abc"
                value={formData.subdomain}
                onChange={(e) => handleSubdomainChange(e.target.value)}
                required
                disabled={isLoading}
                className="flex-1"
              />
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                .carga360.com
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Solo letras minúsculas, números y guiones. Ej: empresa-abc
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Nota:</strong> Una vez creada la empresa, podrás asignar
              usuarios desde el panel de gestión de usuarios.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creando...
                </>
              ) : (
                <>
                  <Building className="h-4 w-4 mr-2" />
                  Crear Empresa
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
