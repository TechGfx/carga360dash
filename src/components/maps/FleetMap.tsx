
import React, { useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Driver } from '../../types/driver';
import { Badge } from '../ui/badge';
import { Truck, MapPin } from 'lucide-react';
import { cn } from '../../lib/utils';

// Coordenadas Centro (Medellín)
const CENTER: [number, number] = [6.2442, -75.5812];

interface FleetMapProps {
  drivers: Driver[];
  interactive?: boolean; // Prop para controlar si es mapa completo o solo visualización de fondo
  className?: string;
}

// --- Componente para Auto-Centrar el Mapa ---
function MapBounds({ drivers }: { drivers: Driver[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (drivers && drivers.length > 0) {
      const points = drivers
        .filter(d => d.location && typeof d.location.lat === 'number')
        .map(d => [d.location!.lat, d.location!.lng] as [number, number]);

      if (points.length > 0) {
         const bounds = L.latLngBounds(points);
         if (bounds.isValid()) {
             map.fitBounds(bounds, { 
                 padding: [50, 50], 
                 maxZoom: 13,
                 animate: true 
             });
         }
      }
    }
  }, [drivers, map]);
  
  return null;
}

// --- Componente para Invalidar el Tamaño del Mapa (fix para modales/tabs ocultos) ---
function MapResizeHandler() {
  const map = useMap();
  
  useEffect(() => {
    // Invalidar el tamaño inmediatamente al montar
    const invalidateSize = () => {
      map.invalidateSize();
    };
    
    // Invalidar múltiples veces para asegurar que funcione
    invalidateSize();
    setTimeout(invalidateSize, 0);
    setTimeout(invalidateSize, 100);
    setTimeout(invalidateSize, 300);
    setTimeout(invalidateSize, 500);
    
    // Invalidar el tamaño cuando cambia el tamaño de la ventana
    const handleResize = () => {
      map.invalidateSize();
    };
    
    window.addEventListener('resize', handleResize);
    
    // Usar ResizeObserver para detectar cambios en el contenedor del mapa
    const mapContainer = map.getContainer();
    let resizeObserver: ResizeObserver | null = null;
    
    if (typeof ResizeObserver !== 'undefined' && mapContainer) {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(mapContainer);
    }
    
    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [map]);
  
  return null;
}

// --- Generador de Iconos SVG Base64 (Infalible) ---
const getIconUrl = (color: string) => {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3" fill="#ffffff"></circle>
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const createDriverIcon = (driver: Driver) => {
    let color = "#64748b"; // slate
    if (driver.estado === 'activo') color = "#10b981"; // emerald
    else if (driver.estado === 'en_ruta') color = "#3b82f6"; // blue
    else if (driver.estado === 'mantenimiento') color = "#f59e0b"; // amber

    return L.icon({
        iconUrl: getIconUrl(color),
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -38],
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        shadowSize: [41, 41],
        shadowAnchor: [12, 41]
    });
};

export default function FleetMap({ drivers, interactive = true, className }: FleetMapProps) {
  // Usar useRef para rastrear si el mapa ya fue inicializado
  const mapInitializedRef = useRef(false);
  
  // Asegurar que hay datos antes de renderizar marcadores - usar useMemo para estabilizar
  const activeDrivers = useMemo(() => 
    drivers.filter(d => d.location && typeof d.location.lat === 'number'),
    [drivers]
  );
  
  // #region agent log
  useEffect(() => {
    if (mapInitializedRef.current) {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'src/components/maps/FleetMap.tsx:77',message:'WARNING: FleetMap re-rendering after initialization',data:{interactive,driversCount:activeDrivers.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
      // #endregion
      return;
    }
    mapInitializedRef.current = true;
    fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'src/components/maps/FleetMap.tsx:82',message:'FleetMap component mounted',data:{interactive,driversCount:activeDrivers.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    return () => {
      mapInitializedRef.current = false;
      fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'src/components/maps/FleetMap.tsx:87',message:'FleetMap component unmounting',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    };
  }, []); // Solo ejecutar una vez al montar
  // #endregion

  // Generar una key única y estable para evitar re-inicialización del mapa
  const mapKey = useMemo(() => 
    `fleet-map-${interactive ? 'interactive' : 'static'}-${activeDrivers.length}`,
    [interactive, activeDrivers.length]
  );

  return (
    <div className={cn("h-full w-full bg-slate-900 overflow-hidden relative z-0", className, interactive ? "rounded-2xl" : "")}>
        <MapContainer 
            key={mapKey}
            center={CENTER} 
            zoom={11} 
            style={{ height: '100%', width: '100%', zIndex: 0 }}
            scrollWheelZoom={interactive}
            zoomControl={interactive}
            dragging={interactive}
            doubleClickZoom={interactive}
            boxZoom={interactive}
            keyboard={interactive}
            attributionControl={interactive}
        >
            {/* Usamos un mapa oscuro (CartoDB Dark Matter) para que se vea profesional de fondo */}
            <TileLayer
                attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            
            <MapResizeHandler />
            <MapBounds drivers={activeDrivers} />
            
            {activeDrivers.map((driver) => (
                <Marker 
                    key={driver.id} 
                    position={[driver.location!.lat, driver.location!.lng]}
                    icon={createDriverIcon(driver)}
                >
                    {interactive && (
                        <Popup className="custom-popup" closeButton={false}>
                            <div className="p-2 min-w-[180px]">
                                <div className="font-bold text-sm text-slate-800 mb-1">{driver.nombre}</div>
                                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                                    <Truck className="h-3 w-3" /> 
                                    <span>{driver.vehiculo}</span>
                                </div>
                                <div className="flex justify-between items-center border-t pt-2 mt-1">
                                    <Badge variant={
                                        driver.estado === 'activo' ? 'success' : 
                                        driver.estado === 'en_ruta' ? 'info' :
                                        driver.estado === 'mantenimiento' ? 'warning' : 'neutral'
                                    } className="text-[10px] px-1.5 h-5">
                                        {driver.estado.toUpperCase()}
                                    </Badge>
                                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                                        <MapPin className="h-3 w-3" />
                                        {driver.location?.lastUpdated?.split(' ')[0]}
                                    </div>
                                </div>
                            </div>
                        </Popup>
                    )}
                </Marker>
            ))}
        </MapContainer>
        
        {/* Leyenda Flotante (Solo si es interactivo) */}
        {interactive && (
            <div className="absolute bottom-6 right-6 z-[400] bg-slate-900/90 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-2xl text-xs min-w-[150px]">
                 <div className="font-bold text-white mb-3 border-b border-white/10 pb-2 tracking-wide uppercase text-[10px] flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
                    Estado de Flota
                 </div>
                 <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] border border-emerald-400/50"></span>
                        <span className="text-slate-300 font-medium">Disponible</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] border border-blue-400/50"></span>
                        <span className="text-slate-300 font-medium">En Ruta</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)] border border-amber-400/50"></span>
                        <span className="text-slate-300 font-medium">Mantenimiento</span>
                    </div>
                 </div>
            </div>
        )}
    </div>
  );
}
