"use client";

import React, { useState } from "react";
import { PlusCircle, Truck } from "lucide-react";
import { Button } from "../../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { NewDispatchWizard } from "./components/NewDispatchWizard";
import { DispatchKanban } from "./components/DispatchKanban";

export default function DespachosPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
                Orquesta y monitorea la salida de cargas en tiempo real
              </p>
            </div>
          </div>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
          size="lg"
        >
          <PlusCircle className="h-5 w-5" />
          Nuevo Despacho
        </Button>
      </div>

      {/* Kanban Board */}
      <DispatchKanban />

      {/* Modal for New Dispatch */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Asistente de Nuevo Despacho</DialogTitle>
            <DialogDescription>
              Sigue los pasos para configurar y validar un nuevo despacho.
            </DialogDescription>
          </DialogHeader>
          <NewDispatchWizard closeModal={() => setIsModalOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
