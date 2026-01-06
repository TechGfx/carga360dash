// src/app/dashboard/despachos/components/orden-carga/steps/Step4_Asignacion.tsx
"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Driver } from "@/types/driver";
import type { Vehicle, VehicleType } from "@/types/vehicle";
import { Truck, User } from "lucide-react";
import React from "react";

interface Props {
  data: any;
  updateField: (field: string, value: any) => void;
  drivers: Driver[];
  vehicles: Vehicle[];
  validationErrors: { [key: string]: string };
}

const vehicleTypes: { value: VehicleType; label: string }[] = [
  { value: "turbo", label: "Turbo (4-8 Ton)" },
  { value: "sencillo", label: "Sencillo (hasta 4 Ton)" },
  { value: "doble_troque", label: "Doble Troque (hasta 17 Ton)" },
  { value: "tractomula", label: "Tractomula (hasta 36 Ton)" },
  { value: "mini_van", label: "Mini Van / Furgón Ligero" },
];

export function Step4_Asignacion({
  data,
  updateField,
  drivers,
  vehicles,
  validationErrors,
}: Props) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="space-y-2">
        <Label htmlFor="tipo_vehiculo_requerido">
          Tipo de Vehículo Requerido
        </Label>
        <Select
          value={data.tipo_vehiculo_requerido || ""}
          onValueChange={(value) =>
            updateField("tipo_vehiculo_requerido", value)
          }
        >
          <SelectTrigger id="tipo_vehiculo_requerido">
            <SelectValue placeholder="Seleccione un tipo de vehículo..." />
          </SelectTrigger>
          <SelectContent>
            {vehicleTypes.map((vt) => (
              <SelectItem key={vt.value} value={vt.value}>
                {vt.label}
              </SelectItem>
            ))}
            <SelectItem value="Otro">
              Otro (Especificar en restricciones)
            </SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Describe el tipo de vehículo necesario para esta carga.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="vehiculo_id" className="flex items-center gap-2">
            <Truck className="h-4 w-4" /> Asignar Vehículo (Opcional)
          </Label>
          <Select
            value={data.vehiculo_id || ""}
            onValueChange={(value) =>
              updateField("vehiculo_id", value === "null" ? null : value)
            }
          >
            <SelectTrigger id="vehiculo_id">
              <SelectValue placeholder="Seleccione un vehículo..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="null">Sin asignar</SelectItem>
              {vehicles.map((vehicle) => (
                <SelectItem key={vehicle.id} value={vehicle.id}>
                  {vehicle.placa} - {vehicle.marca} {vehicle.modelo}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="conductor_id" className="flex items-center gap-2">
            <User className="h-4 w-4" /> Asignar Conductor (Opcional)
          </Label>
          <Select
            value={data.conductor_id || ""}
            onValueChange={(value) =>
              updateField("conductor_id", value === "null" ? null : value)
            }
          >
            <SelectTrigger id="conductor_id">
              <SelectValue placeholder="Seleccione un conductor..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="null">Sin asignar</SelectItem>
              {drivers.map((driver) => (
                <SelectItem key={driver.id} value={driver.id}>
                  {driver.nombre} ({driver.cedula})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="restricciones_operativas">
          Restricciones Operativas
        </Label>
        <Textarea
          id="restricciones_operativas"
          placeholder="Ej: El vehículo no puede ser modelo inferior a 2015. Requiere GPS. No transitar de noche."
          value={data.restricciones_operativas || ""}
          onChange={(e) =>
            updateField("restricciones_operativas", e.target.value)
          }
          rows={3}
        />
        <p className="text-xs text-muted-foreground">
          Añade cualquier restricción o requisito especial para el transporte.
        </p>
      </div>
    </div>
  );
}
