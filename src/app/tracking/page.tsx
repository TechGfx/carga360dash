
"use client";

<<<<<<< HEAD
import React, { useState, useEffect } from "react";
=======
import React, { useState } from "react";
>>>>>>> 9512943437e087233e544770178480df0f8c6177
import { Search, ArrowRight, Package, Truck, MapPin, CheckCircle2, AlertCircle, Loader2, Container, User, Navigation } from "lucide-react";
import { LogoFull } from "../../components/ui/logo";
import { Button } from "../../components/ui/button";
import { Timeline, TimelineStep } from "../../components/ui/timeline";
import { getShipments } from "../../lib/services/shipments";
import { getRemesas } from "../../lib/services/remesas";
import { getManifests } from "../../lib/services/manifests"; // Importar Manifiestos
import { getDrivers } from "../../lib/services/drivers"; // Importar Conductores
import { Shipment } from "../../types/shipment";
import { Remesa } from "../../types/remesa";
import Link from "../../lib/link";

<<<<<<< HEAD
// Componente para mostrar el año (solo en cliente para evitar problemas de hidratación)
function FooterYear() {
  const [year, setYear] = useState<number>(2024);
  
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  
  return (
    <footer className="bg-white border-t py-8 text-center text-slate-400 text-sm">
      <p>© {year} Carga360. Plataforma de Logística Inteligente.</p>
    </footer>
  );
}

=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
// Unified Interface for UI Display
interface TrackingResult {
  type: 'paqueteria' | 'carga_masiva';
  id: string;
  trackingNumber: string;
  origin: string;
  destination: string;
  sender: string;
  receiver: string;
  content: string;
  weight: string;
  status: string;
  date: string;
  address: string;
  rawData: Shipment | Remesa;
  // New Fields for Real-Time Tracking
  driverName?: string;
  currentLocation?: string;
  plate?: string;
}

export default function TrackingPage() {
  const [guideNumber, setGuideNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
<<<<<<< HEAD
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideNumber.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);
    setHasSearched(true);

    try {
      const searchTerm = guideNumber.trim().toLowerCase();

      // 1. Fetch ALL relevant data to cross-reference
      const [shipments, remesas, manifests, drivers] = await Promise.all([
          getShipments().catch(() => []),
          getRemesas().catch(() => []),
          getManifests().catch(() => []),
          getDrivers().catch(() => [])
      ]);
      
      // 2. Find the basic record (Shipment or Remesa)
      let foundShipment = shipments.find(s => 
        s.guia.toLowerCase() === searchTerm || 
        (s.consecutivo_remesa && s.consecutivo_remesa.toLowerCase() === searchTerm)
      );

      let foundRemesa = remesas.find(r => 
        r.consecutivo.toLowerCase() === searchTerm
      );

      // --- LOGIC: LINK TO MANIFEST & DRIVER ---
      // Determine the ID we are looking for in the manifest
      const targetId = foundShipment?.id || foundRemesa?.id;
      
      let realTimeInfo = {
          statusOverride: null as string | null,
          driverName: undefined as string | undefined,
          location: undefined as string | undefined,
          plate: undefined as string | undefined
      };

      if (targetId) {
          // Find an active manifest that contains this shipment/remesa
          // Note: In a real DB we would query this directly. Here we search the arrays.
          const activeManifest = manifests.find(m => 
              (m.remesas_asociadas?.includes(targetId)) && 
              (m.estado === 'en_transito' || m.estado === 'emitido')
          );

          if (activeManifest) {
              const driver = drivers.find(d => d.id === activeManifest.conductor_id);
              
              // If we found a driver and the manifest is moving, override the status!
              if (driver) {
                  realTimeInfo.statusOverride = 'en_transito'; // Force status to 'In Transit'
                  realTimeInfo.driverName = driver.nombre;
                  realTimeInfo.plate = activeManifest.vehiculo_placa;
                  
                  // Use driver's real-time location if available
                  if (driver.location && driver.location.lastUpdated) {
                      realTimeInfo.location = driver.location.lastUpdated;
                  } else {
                      // Fallback logic based on route progress (simulated)
                      realTimeInfo.location = `En ruta hacia ${activeManifest.ruta_nombre?.split('-')[1] || 'Destino'}`;
                  }
              }
          }
      }

      // 3. Normalize Data for UI
      if (foundShipment) {
          setResult({
              type: 'paqueteria',
              id: foundShipment.id,
              trackingNumber: foundShipment.guia,
              origin: foundShipment.ciudad_origen,
              destination: foundShipment.ciudad_destino,
              sender: foundShipment.cliente_remitente,
              receiver: foundShipment.cliente_destinatario,
              content: foundShipment.descripcion,
              weight: `${foundShipment.peso_kg} Kg`,
              status: realTimeInfo.statusOverride || foundShipment.estado, // Use override if active
              date: foundShipment.created_at,
              address: foundShipment.direccion_entrega,
              rawData: foundShipment,
              driverName: realTimeInfo.driverName,
              currentLocation: realTimeInfo.location,
              plate: realTimeInfo.plate
          });
      } else if (foundRemesa) {
          setResult({
              type: 'carga_masiva',
              id: foundRemesa.id,
              trackingNumber: `RNDC-${foundRemesa.consecutivo}`,
              origin: foundRemesa.ciudad_origen,
              destination: foundRemesa.ciudad_destino,
              sender: foundRemesa.remitente_nombre,
              receiver: foundRemesa.destinatario_nombre,
              content: foundRemesa.descripcion_producto,
              weight: `${foundRemesa.cantidad} ${foundRemesa.unidad_medida === '1' ? 'Kg' : 'Gal'}`,
              status: realTimeInfo.statusOverride || foundRemesa.estado, // Use override if active
              date: foundRemesa.created_at || new Date().toISOString(),
              address: foundRemesa.direccion_entrega,
              rawData: foundRemesa,
              driverName: realTimeInfo.driverName,
              currentLocation: realTimeInfo.location,
              plate: realTimeInfo.plate
          });
      } else {
          setError("No encontramos ningún envío o remesa con ese número.");
      }

    } catch (err) {
      setError("Error de conexión. Intente nuevamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Helper para construir la línea de tiempo basada en el estado unificado
  const getTimelineSteps = (result: TrackingResult): TimelineStep[] => {
<<<<<<< HEAD
    // Formatear fecha de manera consistente (sin usar toLocaleString para evitar problemas de hidratación)
    const formatDate = (dateString: string) => {
      try {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${day}/${month}/${year} ${hours}:${minutes}`;
      } catch {
        return dateString;
      }
    };

=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    const steps: TimelineStep[] = [
      {
        title: "Orden Registrada",
        description: "Documentación generada en sistema.",
<<<<<<< HEAD
        date: formatDate(result.date),
=======
        date: new Date(result.date).toLocaleString(),
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        status: 'completed',
        icon: Package
      },
      {
        title: "Despachado / En Bodega",
        description: `Mercancía recibida en origen (${result.origin.split('-')[0]}).`,
        status: ['recolectado', 'en_bodega', 'en_transito', 'entregado'].includes(result.status) ? 'completed' : 
               result.status === 'pendiente' ? 'current' : 'pending',
        icon: CheckCircle2
      },
      {
        title: "En Tránsito Nacional",
        // Dynamic description based on real-time data
        description: result.currentLocation 
            ? `Ubicación actual: ${result.currentLocation}` 
            : `Viajando hacia ${result.destination.split('-')[0]}.`,
        status: ['en_transito', 'entregado'].includes(result.status) ? 'completed' :
               result.status === 'en_bodega' || result.status === 'recolectado' ? 'current' : 'pending',
        icon: Truck
      },
      {
        title: "Entregado",
        description: `Entregado a ${result.receiver} en ${result.address}.`,
        status: result.status === 'entregado' ? 'completed' : 
               result.status === 'en_transito' ? 'current' : 'pending',
        icon: MapPin
      }
    ];
    return steps;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      {/* Header */}
<<<<<<< HEAD
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-50" suppressHydrationWarning>
        <div className="[&_*]:!text-slate-900">
          <LogoFull lightMode={false} />
        </div>
=======
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <LogoFull />
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        <Link href="/login" className="text-sm font-medium text-primary hover:underline">
          Acceso Corporativo &rarr;
        </Link>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <div className="bg-secondary py-16 px-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
            
            <div className="max-w-3xl mx-auto text-center relative z-10 space-y-6">
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    Rastrea tu carga en tiempo real
                </h1>
                <p className="text-blue-100 text-lg">
                    Ingresa tu número de guía (Paquetería) o consecutivo de remesa (Carga Masiva).
                </p>

                <form onSubmit={handleSearch} className="relative max-w-lg mx-auto mt-8 group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Ej: GUIA-1001 o 0001" 
                        className="block w-full pl-12 pr-4 py-4 rounded-full border-0 text-slate-900 shadow-xl ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-lg transition-all"
                        value={guideNumber}
                        onChange={(e) => setGuideNumber(e.target.value)}
                    />
                    <div className="absolute inset-y-2 right-2">
                        <Button 
                            type="submit" 
                            size="icon" 
                            className="h-full w-12 rounded-full shadow-md" 
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
                        </Button>
                    </div>
                </form>
            </div>
        </div>

        {/* Results Section */}
<<<<<<< HEAD
        <div className="flex-1 max-w-4xl w-full mx-auto p-6 -mt-8 relative z-20 mb-10" suppressHydrationWarning>
            {isMounted && hasSearched && !loading && !result && (
=======
        <div className="flex-1 max-w-4xl w-full mx-auto p-6 -mt-8 relative z-20 mb-10">
            {hasSearched && !loading && !result && (
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                <div className="bg-white rounded-xl shadow-lg border border-red-100 p-8 text-center animate-in fade-in slide-in-from-bottom-4">
                    <div className="mx-auto w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
                        <AlertCircle className="h-8 w-8 text-red-500" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">No encontramos resultados</h3>
                    <p className="text-slate-500 max-w-md mx-auto">
                        Verifica que el número <strong>"{guideNumber}"</strong> sea correcto. Probamos buscando en Guías de Paquetería y Consecutivos de Remesa.
                    </p>
                </div>
            )}

<<<<<<< HEAD
            {isMounted && result && (
=======
            {result && (
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                <div className="bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-500">
                    {/* Shipment Header */}
                    <div className="bg-slate-50 border-b p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded text-white ${result.type === 'paqueteria' ? 'bg-orange-500' : 'bg-blue-600'}`}>
                                    {result.type === 'paqueteria' ? 'Paquetería' : 'Carga Masiva RNDC'}
                                </span>
                            </div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">{result.trackingNumber}</h2>
                        </div>
                        <div className="text-right">
                             <div className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                                 result.status === 'entregado' ? 'bg-green-100 text-green-700' :
                                 result.status === 'novedad' || result.status === 'anulada' ? 'bg-red-100 text-red-700' :
                                 'bg-blue-100 text-blue-700'
                             }`}>
                                 {result.status.replace('_', ' ').toUpperCase()}
                             </div>
                        </div>
                    </div>

                    {/* LIVE TRACKING INFO (If Active) */}
                    {result.status === 'en_transito' && result.currentLocation && (
                        <div className="bg-blue-50/50 border-b border-blue-100 p-4 flex items-start gap-3 animate-pulse">
                            <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                                <Navigation className="h-5 w-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-blue-900 text-sm">Carga en Movimiento</h4>
                                <p className="text-sm text-blue-800">{result.currentLocation}</p>
                                {result.plate && <p className="text-xs text-blue-600 mt-1 font-medium">Vehículo: {result.plate} • Conductor: {result.driverName}</p>}
                            </div>
                        </div>
                    )}

                    <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-b">
                        <div className="p-6">
                            <p className="text-xs text-slate-500 mb-1">Origen</p>
                            <p className="font-semibold text-slate-800">{result.origin.split('-')[0]}</p>
                            <p className="text-sm text-slate-500 mt-2">{result.sender}</p>
                        </div>
                        <div className="p-6">
                            <p className="text-xs text-slate-500 mb-1">Destino</p>
                            <p className="font-semibold text-slate-800">{result.destination.split('-')[0]}</p>
                            <p className="text-sm text-slate-500 mt-2">{result.receiver}</p>
                        </div>
                        <div className="p-6">
                            <p className="text-xs text-slate-500 mb-1">Detalles de Carga</p>
                            <p className="font-medium text-slate-800 flex items-center gap-2">
                                {result.type === 'carga_masiva' ? <Container className="h-4 w-4 text-blue-600"/> : <Package className="h-4 w-4 text-orange-500"/>}
                                {result.weight}
                            </p>
                            <p className="text-sm text-slate-500 mt-1 line-clamp-2">{result.content}</p>
                        </div>
                    </div>

                    {/* Timeline Area */}
                    <div className="p-8 bg-white">
<<<<<<< HEAD
                        <h3 className="font-bold text-lg mb-6 flex items-center gap-2 text-slate-900">
=======
                        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                            <MapPin className="h-5 w-5 text-primary" /> Seguimiento del Envío
                        </h3>
                        <div className="pl-2">
                            <Timeline steps={getTimelineSteps(result)} />
                        </div>
                    </div>

                    {/* Proof of Delivery / Footer */}
                    {result.status === 'entregado' && (
                        <div className="bg-emerald-50/50 p-6 border-t border-emerald-100 text-center">
                            <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-2" />
                            <h4 className="font-bold text-emerald-900">Entrega Confirmada</h4>
                            <p className="text-sm text-emerald-700">Este servicio se completó exitosamente.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
      </main>

<<<<<<< HEAD
      <FooterYear />
=======
      <footer className="bg-white border-t py-8 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Carga360. Plataforma de Logística Inteligente.</p>
      </footer>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    </div>
  );
}
