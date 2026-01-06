"use client";

import React, { useState, useEffect } from "react";
import {
  getOrdenesCarga,
  confirmarOrden,
} from "@/lib/services/ordenesCarga.service";
import { useToast } from "@/hooks/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Loader2,
  Edit,
  CheckCircle,
  FileText,
  AlertTriangle,
} from "lucide-react";

const formatCurrency = (value?: number) => {
  if (typeof value !== "number") return "$ 0";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
};

const formatDate = (dateString?: string) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getStatusVariant = (status: string) => {
  switch (status) {
    case "Borrador":
      return "outline";
    case "Confirmada":
      return "default";
    case "Ejecutada":
      return "secondary";
    case "Cancelada":
      return "destructive";
    default:
      return "default";
  }
};

// The component now accepts an onEdit function prop
export function OrdenesCargaTable({
  onEdit,
}: {
  onEdit: (order: any) => void;
}) {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchOrders = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getOrdenesCarga();
      setOrders(data);
    } catch (e: any) {
      setError(e.message);
      toast({
        variant: "destructive",
        title: "Error al cargar órdenes",
        description: e.message,
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleConfirmar = async (id: string) => {
    try {
      await confirmarOrden(id);
      toast({
        title: "Orden Confirmada",
        description: "La orden está lista para generar el manifiesto.",
      });
      fetchOrders(); // Refresh data
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Error al confirmar",
        description: e.message,
      });
    }
  };

  // Placeholder actions for flows that are not yet implemented
  const handleGenerarManifiesto = (id: string) =>
    alert(`TODO: Generar manifiesto para orden ${id}`);
  const handleVerPDF = (id: string) => alert(`TODO: Ver PDF de orden ${id}`);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 bg-red-100 p-4 rounded-md flex items-center gap-2">
        <AlertTriangle className="h-5 w-5" /> Error: {error}
      </div>
    );
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Orden</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Destino</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead className="text-right">Flete</TableHead>
            <TableHead className="w-[50px]">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-semibold">
                {order.numero_orden}
              </TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(order.estado)}>
                  {order.estado}
                </Badge>
              </TableCell>
              <TableCell>{order.cliente_nombre}</TableCell>
              <TableCell>{order.destino?.ciudad || "N/A"}</TableCell>
              <TableCell>{formatDate(order.created_at)}</TableCell>
              <TableCell className="text-right font-medium">
                {formatCurrency(order.valor_flete)}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Abrir menú</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {order.estado === "Borrador" && (
                      <>
                        <DropdownMenuItem onClick={() => onEdit(order)}>
                          <Edit className="mr-2 h-4 w-4" /> Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleConfirmar(order.id)}
                        >
                          <CheckCircle className="mr-2 h-4 w-4" /> Confirmar
                        </DropdownMenuItem>
                      </>
                    )}
                    {order.estado === "Confirmada" && (
                      <DropdownMenuItem
                        onClick={() => handleGenerarManifiesto(order.id)}
                      >
                        <FileText className="mr-2 h-4 w-4" /> Generar Manifiesto
                      </DropdownMenuItem>
                    )}
                    {order.estado === "Ejecutada" && (
                      <DropdownMenuItem onClick={() => handleVerPDF(order.id)}>
                        <FileText className="mr-2 h-4 w-4" /> Ver PDF
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {orders.length === 0 && (
        <div className="text-center p-8 text-muted-foreground">
          No se encontraron órdenes de carga.
        </div>
      )}
    </div>
  );
}
