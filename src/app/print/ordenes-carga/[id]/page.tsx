"use client";

import { useEffect, useState } from "react";
import { PDFViewer } from "@react-pdf/renderer";
import OrdenCargaPDF from "@/components/pdf/OrdenCargaPDF";
import { Loader2 } from "lucide-react";

export default function OrdenCargaPDFPage({ params }: { params: { id: string } }) {
  const [orden, setOrden] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrden = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/ordenes-carga/${params.id}`);
        if (!res.ok) {
          throw new Error(`Error ${res.status}: ${await res.text()}`);
        }
        const data = await res.json();
        setOrden(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrden();
  }, [params.id]);

  if (loading) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-800 text-white">
            <Loader2 className="h-12 w-12 animate-spin mb-4" />
            <p className="text-lg">Cargando Orden de Carga...</p>
        </div>
    );
  }

  if (error) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-800 text-white p-8">
            <h2 className="text-2xl font-bold text-destructive mb-4">Error al Cargar el Documento</h2>
            <p className="text-lg bg-red-500/10 p-4 rounded-md">{error}</p>
        </div>
    );
  }

  if (!orden) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-800 text-white">
            <p>No se encontró la orden de carga.</p>
        </div>
    );
  }

  return (
    <PDFViewer style={{ width: '100%', height: '100vh' }}>
      <OrdenCargaPDF data={orden} />
    </PDFViewer>
  );
}
