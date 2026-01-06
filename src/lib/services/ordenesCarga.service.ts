// src/lib/services/ordenesCarga.service.ts

import { createClient } from "../supabase";

// Tipo de datos para crear/actualizar una Orden de Carga.
// Se basa en el esquema de la tabla `ordenes_carga`.
export type OrdenCargaPayload = {
  remitente_id: string;
  destinatario_id: string;
  transportadora_id?: string;
  tipo_operacion: string;
  origen: any; // JSONB
  destino: any; // JSONB
  ventana_cargue_inicio?: string;
  ventana_cargue_fin?: string;
  ventana_entrega_inicio?: string;
  ventana_entrega_fin?: string;
  tipo_mercancia?: string;
  descripcion_detallada: string;
  peso_kg?: number;
  volumen_m3?: number;
  unidades?: number;
  mercancia_peligrosa?: boolean;
  observaciones_manipulacion?: string;
  tipo_vehiculo_requerido?: string;
  vehiculo_id?: string;
  conductor_id?: string;
  valor_flete: number;
  valor_anticipo?: number;
  forma_pago?: string;
  observaciones_comerciales?: string;
};

/**
 * Crea una nueva Orden de Carga en estado 'Borrador'.
 * Asigna automáticamente el tenant, usuario creador y un número de orden único.
 * @param payload - Datos iniciales para la orden de carga.
 * @returns La nueva orden de carga creada.
 */
export async function crearOrdenBorrador(payload: Partial<OrdenCargaPayload>) {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw new Error("No hay sesión activa.");

  const { data: profile } = await supabase
    .from("profiles")
    .select("tenant_id")
    .eq("id", session.user.id)
    .single();
  const tenantId = profile?.tenant_id;
  if (!tenantId)
    throw new Error("No se pudo obtener el ID del tenant para el usuario.");

  const numero_orden = `OC-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  const { data: newOrder, error } = await supabase
    .from("ordenes_carga")
    .insert({
      ...payload,
      estado: "Borrador",
      numero_orden,
      tenant_id: tenantId,
      created_by: session.user.id,
    })
    .select()
    .single();

  if (error) {
    console.error("Error al crear la orden borrador:", error);
    throw error;
  }

  return newOrder;
}

/**
 * Actualiza una Orden de Carga existente.
 * Solo permite la edición si la orden está en estado 'Borrador'.
 * Valida reglas de negocio como el monto del anticipo.
 * @param id - El ID de la orden a actualizar.
 * @param payload - Los campos a actualizar.
 * @returns La orden de carga actualizada.
 */
export async function actualizarOrden(
  id: string,
  payload: Partial<OrdenCargaPayload>,
) {
  const supabase = createClient();

  const { data: existingOrder, error: fetchError } = await supabase
    .from("ordenes_carga")
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !existingOrder) {
    throw new Error("La orden de carga no existe o no se pudo encontrar.");
  }

  if (existingOrder.estado !== "Borrador") {
    throw new Error(
      "Solo las órdenes en estado 'Borrador' pueden ser editadas.",
    );
  }

  const newFlete = payload.valor_flete ?? existingOrder.valor_flete;
  const newAnticipo = payload.valor_anticipo ?? existingOrder.valor_anticipo;

  if (newAnticipo > newFlete) {
    throw new Error(
      "El valor del anticipo no puede ser mayor al valor del flete.",
    );
  }

  const { data: updatedOrder, error: updateError } = await supabase
    .from("ordenes_carga")
    .update({
      ...payload,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (updateError) {
    console.error("Error al actualizar la orden:", updateError);
    throw updateError;
  }

  return updatedOrder;
}

/**
 * Confirma una Orden de Carga, cambiando su estado a 'Confirmada'.
 * Realiza validaciones finales para asegurar que la orden está completa.
 * @param id - El ID de la orden a confirmar.
 * @returns La orden de carga confirmada.
 */
export async function confirmarOrden(id: string) {
  const supabase = createClient();

  const { data: order, error: fetchError } = await supabase
    .from("ordenes_carga")
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !order) {
    throw new Error("La orden de carga no existe.");
  }

  if (order.estado !== "Borrador") {
    throw new Error("Solo se pueden confirmar órdenes en estado 'Borrador'.");
  }

  // Validaciones duras de campos obligatorios
  const requiredFields = [
    "remitente_id",
    "destinatario_id",
    "valor_flete",
    "descripcion_detallada",
    "origen",
    "destino",
  ];
  const missingFields = requiredFields.filter((field) => !order[field]);

  if (missingFields.length > 0) {
    throw new Error(
      `Faltan campos obligatorios para confirmar: ${missingFields.join(", ")}.`,
    );
  }

  const { data: confirmedOrder, error: updateError } = await supabase
    .from("ordenes_carga")
    .update({ estado: "Confirmada", updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (updateError) {
    throw updateError;
  }

  return confirmedOrder;
}

/**
 * Cancela una Orden de Carga.
 * No se puede cancelar si ya fue ejecutada.
 * @param id - The ID of the order to cancel.
 * @returns The canceled order.
 */
export async function cancelarOrden(id: string) {
  const supabase = createClient();

  const { data: order, error: fetchError } = await supabase
    .from("ordenes_carga")
    .select("estado")
    .eq("id", id)
    .single();

  if (fetchError || !order) {
    throw new Error("La orden de carga no existe.");
  }

  if (order.estado === "Ejecutada" || order.estado === "Cancelada") {
    throw new Error(
      `La orden no se puede cancelar porque su estado actual es '${order.estado}'.`,
    );
  }

  const { data: cancelledOrder, error: updateError } = await supabase
    .from("ordenes_carga")
    .update({ estado: "Cancelada", updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (updateError) {
    throw updateError;
  }

  return cancelledOrder;
}

/**
 * Obtiene todas las órdenes de carga para el tenant del usuario actual.
 * Realiza un join con la tabla de clientes para obtener datos del remitente y destinatario.
 * @returns Una promesa que se resuelve en un array de órdenes de carga.
 */
export async function getOrdenesCarga() {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return [];

  const { data: profile } = await supabase
    .from("profiles")
    .select("tenant_id")
    .eq("id", session.user.id)
    .single();
  const tenantId = profile?.tenant_id;
  if (!tenantId) return [];

  const { data, error } = await supabase
    .from("ordenes_carga")
    .select(
      `
      *,
      remitente:clientes!remitente_id(nombre, identificacion),
      destinatario:clientes!destinatario_id(nombre, identificacion)
    `,
    )
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching load orders:", error);
    throw error;
  }

  // Aplana los nombres para un uso más fácil en la UI
  return data.map((d) => ({
    ...d,
    remitente_nombre: d.remitente?.nombre,
    remitente_identificacion: d.remitente?.identificacion,
    destinatario_nombre: d.destinatario?.nombre,
    destinatario_identificacion: d.destinatario?.identificacion,
    // For the table display
    cliente_nombre: d.remitente?.nombre || "N/A",
  }));
}

/**
 * Obtiene una única orden de carga por su ID, incluyendo datos relacionados.
 * @param id - El ID de la orden de carga a obtener.
 * @returns Una promesa que se resuelve con los datos de la orden de carga.
 */
export async function getOrdenCargaById(id: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("ordenes_carga")
    .select(
      `
            *,
            remitente:clientes!remitente_id(*),
            destinatario:clientes!destinatario_id(*),
            conductor:conductores!conductor_id(*),
            vehiculo:vehiculos!vehiculo_id(*)
        `,
    )
    .eq("id", id)
    .single();

  if (error) {
    console.error(`Error fetching load order with id ${id}:`, error);
    throw error;
  }

  return data;
}
