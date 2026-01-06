"use client";

import React, { useState } from "react";
import { PlusCircle, Truck } from "lucide-react";
import { Button } from "../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../../../components/ui/dialog";
import { OrdenCargaWizard } from "./components/orden-carga/OrdenCargaWizard";
import { OrdenesCargaTable } from "./components/OrdenesCargaTable";

export default function DespachosPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // State to hold the order being edited
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  const handleCreateNew = () => {
    setSelectedOrder(null);
    setIsModalOpen(true);
  };

  const handleEditOrder = (order: any) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/40">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Truck className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Gestión de Despachos
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Crea, edita y monitorea órdenes de carga y manifiestos.
              </p>
            </div>
          </div>
        </div>
        <Button
          onClick={handleCreateNew}
          className="gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
          size="lg"
        >
          <PlusCircle className="h-5 w-5" />
          Nueva Orden de Carga
        </Button>
      </div>

      {/* Data Table */}
      <OrdenesCargaTable onEdit={handleEditOrder} />

      {/* Modal for New/Edit Dispatch Wizard */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="w-[95vw] max-w-[1200px] h-[90vh] p-0 flex flex-col">
          {/* Visually hidden header for screen reader accessibility, as required by Radix UI. */}
          <DialogHeader className="sr-only">
            <DialogTitle>Asistente de Orden de Carga</DialogTitle>
            <DialogDescription>
              Formulario para crear o editar una orden de carga, dividido en
              varios pasos.
            </DialogDescription>
          </DialogHeader>

          <OrdenCargaWizard
            key={selectedOrder?.id || "new"} // Use key to force re-mount
            closeModal={handleModalClose}
            initialData={selectedOrder}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
