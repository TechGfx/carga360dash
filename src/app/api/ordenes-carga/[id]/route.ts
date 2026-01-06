// src/app/api/ordenes-carga/[id]/route.ts
import { NextResponse } from "next/server";
import { getOrdenCargaById } from "@/lib/services/ordenesCarga.service";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const ordenCarga = await getOrdenCargaById(params.id);

    if (!ordenCarga) {
      return new NextResponse("Orden de Carga no encontrada", { status: 404 });
    }

    return NextResponse.json(ordenCarga);

  } catch (error: any) {
    console.error(`Error fetching orden de carga ${params.id}:`, error);
    return new NextResponse(`Error interno del servidor: ${error.message}`, { status: 500 });
  }
}
