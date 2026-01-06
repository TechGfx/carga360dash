<<<<<<< HEAD
import React, { useEffect, useMemo, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import { Driver } from "../../types/driver";
import { Badge } from "../ui/badge";
import { Truck, MapPin } from "lucide-react";
import { cn } from "../../lib/utils";
=======

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Driver } from '../../types/driver';
import { Badge } from '../ui/badge';
import { Truck, MapPin } from 'lucide-react';
import { cn } from '../../lib/utils';
>>>>>>> 9512943437e087233e544770178480df0f8c6177

// Coordenadas Centro (Medellín)
const CENTER: [number, number] = [6.2442, -75.5812];

interface FleetMapProps {
  drivers: Driver[];
  interactive?: boolean; // Prop para controlar si es mapa completo o solo visualización de fondo
  className?: string;
<<<<<<< HEAD
  selectedDriverId?: string | null; // ID del driver seleccionado
  onDriverDeselect?: () => void; // Callback para deseleccionar el driver
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
}

// --- Componente para Auto-Centrar el Mapa ---
function MapBounds({ drivers }: { drivers: Driver[] }) {
  const map = useMap();
<<<<<<< HEAD

  useEffect(() => {
    if (drivers && drivers.length > 0) {
      const points = drivers
        .filter((d) => d.location && typeof d.location.lat === "number")
        .map((d) => [d.location!.lat, d.location!.lng] as [number, number]);

      if (points.length > 0) {
        const bounds = L.latLngBounds(points);
        if (bounds.isValid()) {
          map.fitBounds(bounds, {
            padding: [50, 50],
            maxZoom: 13,
            animate: true,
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
    let isMounted = true;
    let timeouts: NodeJS.Timeout[] = [];

    // Función segura para invalidar el tamaño, verificando que el mapa esté listo
    const safeInvalidateSize = () => {
      if (!isMounted) return;

      try {
        // Verificar que el mapa esté completamente inicializado
        const container = map.getContainer();
        if (!container) return;

        // Verificar que el contenedor tenga dimensiones válidas
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        // Verificar que el mapa tenga el método invalidateSize disponible
        if (typeof map.invalidateSize !== "function") return;

        map.invalidateSize();
      } catch (error) {
        // Silenciar errores si el mapa aún no está listo
        // El error puede ocurrir si el mapa no está completamente inicializado
      }
    };

    // Esperar a que el mapa esté completamente cargado usando whenReady
    map.whenReady(() => {
      if (!isMounted) return;

      // Invalidar inmediatamente después de que el mapa esté listo
      safeInvalidateSize();

      // Invalidar con delays adicionales para asegurar que funcione en modales
      timeouts.push(setTimeout(safeInvalidateSize, 100));
      timeouts.push(setTimeout(safeInvalidateSize, 300));
      timeouts.push(setTimeout(safeInvalidateSize, 500));
    });

    // También escuchar el evento 'load' del mapa como respaldo
    const handleMapLoad = () => {
      if (isMounted) {
        safeInvalidateSize();
      }
    };

    map.on("load", handleMapLoad);

    // Invalidar el tamaño cuando cambia el tamaño de la ventana
    const handleResize = () => {
      if (isMounted) {
        safeInvalidateSize();
      }
    };

    window.addEventListener("resize", handleResize);

    // Usar ResizeObserver para detectar cambios en el contenedor del mapa
    // Usar un debounce para evitar llamadas excesivas
    let resizeTimeout: NodeJS.Timeout | null = null;
    const mapContainer = map.getContainer();
    let resizeObserver: ResizeObserver | null = null;

    if (typeof ResizeObserver !== "undefined" && mapContainer) {
      resizeObserver = new ResizeObserver(() => {
        if (!isMounted) return;
        // Debounce para evitar llamadas excesivas
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          if (isMounted) {
            safeInvalidateSize();
          }
        }, 150);
      });
      resizeObserver.observe(mapContainer);
    }

    return () => {
      isMounted = false;
      timeouts.forEach((timeout) => clearTimeout(timeout));
      if (resizeTimeout) clearTimeout(resizeTimeout);
      window.removeEventListener("resize", handleResize);
      map.off("load", handleMapLoad);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [map]);

=======
  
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
  
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  return null;
}

// --- Generador de Iconos SVG Base64 (Infalible) ---
const getIconUrl = (color: string) => {
<<<<<<< HEAD
  const svg = `
=======
    const svg = `
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3" fill="#ffffff"></circle>
    </svg>`;
<<<<<<< HEAD
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const createDriverIcon = (driver: Driver, isSelected: boolean = false) => {
  let color = "#64748b"; // slate
  if (driver.estado === "activo")
    color = "#10b981"; // emerald
  else if (driver.estado === "en_ruta")
    color = "#3b82f6"; // blue
  else if (driver.estado === "mantenimiento") color = "#f59e0b"; // amber

  // Si está seleccionado, usar un color más brillante y tamaño más grande
  if (isSelected) {
    const selectedColor = color === "#64748b" ? "#fbbf24" : color; // amarillo si es slate
    return L.icon({
      iconUrl: getIconUrl(selectedColor),
      iconSize: [50, 50], // Más grande cuando está seleccionado
      iconAnchor: [25, 50],
      popupAnchor: [0, -48],
      shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      shadowSize: [51, 51],
      shadowAnchor: [12, 51],
    });
  }

  return L.icon({
    iconUrl: getIconUrl(color),
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -38],
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    shadowSize: [41, 41],
    shadowAnchor: [12, 41],
  });
};

// Componente para un Marker con referencia al mapa
function MarkerWithRef({
  driver,
  isSelected,
  selectedDriverId,
  onDriverDeselect,
  interactive,
}: {
  driver: Driver;
  isSelected: boolean;
  selectedDriverId: string | null | undefined;
  onDriverDeselect?: () => void;
  interactive: boolean;
}) {
  const map = useMap();
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (markerRef.current) {
      // Guardar referencia al marcador en el mapa
      if (!(map as any).markerRefs) {
        (map as any).markerRefs = new Map();
      }
      (map as any).markerRefs.set(driver.id, markerRef.current);
    }
  }, [map, driver.id]);

  return (
    <Marker
      ref={markerRef}
      position={[driver.location!.lat, driver.location!.lng]}
      icon={createDriverIcon(driver, isSelected)}
    >
      {interactive && (
        <Popup
          className="custom-popup"
          closeButton={true}
          eventHandlers={{
            remove: () => {
              // Cuando se cierra el popup, deseleccionar el vehículo
              if (onDriverDeselect && selectedDriverId === driver.id) {
                onDriverDeselect();
              }
            },
          }}
        >
          <div className="p-2 min-w-[180px]">
            <div className="font-bold text-sm text-slate-800 mb-1">
              {driver.nombre}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <Truck className="h-3 w-3" />
              <span>{driver.vehiculo}</span>
            </div>
            <div className="flex justify-between items-center border-t pt-2 mt-1">
              <Badge
                variant={
                  driver.estado === "activo"
                    ? "success"
                    : driver.estado === "en_ruta"
                      ? "info"
                      : driver.estado === "mantenimiento"
                        ? "warning"
                        : "neutral"
                }
                className="text-[10px] px-1.5 h-5"
              >
                {driver.estado.toUpperCase()}
              </Badge>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <MapPin className="h-3 w-3" />
                {driver.location?.lastUpdated?.split(" ")[0]}
              </div>
            </div>
          </div>
        </Popup>
      )}
    </Marker>
  );
}

// Componente para manejar la selección del driver y centrar el mapa
function SelectedDriverHandler({
  selectedDriverId,
  drivers,
  onDriverDeselect,
}: {
  selectedDriverId: string | null | undefined;
  drivers: Driver[];
  onDriverDeselect?: () => void;
}) {
  const map = useMap();
  const previousDriverIdRef = useRef<string | null | undefined>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Si no hay selección, volver al zoom estándar y cerrar popups
    if (!selectedDriverId) {
      map.closePopup();
      // Si había un vehículo seleccionado antes, volver al zoom estándar
      if (previousDriverIdRef.current) {
        // Calcular el centro de todos los drivers para volver a la vista general
        const driversWithLocation = drivers.filter(
          (d) => d.location && typeof d.location.lat === "number",
        );
        if (driversWithLocation.length > 0) {
          const bounds = driversWithLocation.map(
            (d) => [d.location!.lat, d.location!.lng] as [number, number],
          );
          const minLat = Math.min(...bounds.map((b) => b[0]));
          const maxLat = Math.max(...bounds.map((b) => b[0]));
          const minLng = Math.min(...bounds.map((b) => b[1]));
          const maxLng = Math.max(...bounds.map((b) => b[1]));
          const centerLat = (minLat + maxLat) / 2;
          const centerLng = (minLng + maxLng) / 2;

          map.setView([centerLat, centerLng], 11, {
            animate: true,
            duration: 0.3,
          });
        } else {
          // Si no hay drivers, volver al centro por defecto
          map.setView(CENTER, 11, {
            animate: true,
            duration: 0.3,
          });
        }
      }
      previousDriverIdRef.current = null;
      return;
    }

    const selectedDriver = drivers.find((d) => d.id === selectedDriverId);
    if (!selectedDriver || !selectedDriver.location) return;

    // Si cambiamos de un vehículo a otro, primero quitar el zoom
    if (
      previousDriverIdRef.current &&
      previousDriverIdRef.current !== selectedDriverId
    ) {
      // Guardar los valores actuales para usar en el timeout
      const currentSelectedId = selectedDriverId;
      const currentSelectedLocation = {
        lat: selectedDriver.location.lat,
        lng: selectedDriver.location.lng,
      };

      // Primero volver al zoom estándar
      const driversWithLocation = drivers.filter(
        (d) => d.location && typeof d.location.lat === "number",
      );
      if (driversWithLocation.length > 0) {
        const bounds = driversWithLocation.map(
          (d) => [d.location!.lat, d.location!.lng] as [number, number],
        );
        const minLat = Math.min(...bounds.map((b) => b[0]));
        const maxLat = Math.max(...bounds.map((b) => b[0]));
        const minLng = Math.min(...bounds.map((b) => b[1]));
        const maxLng = Math.max(...bounds.map((b) => b[1]));
        const centerLat = (minLat + maxLat) / 2;
        const centerLng = (minLng + maxLng) / 2;

        map.setView([centerLat, centerLng], 11, {
          animate: true,
          duration: 0.2,
        });
      }

      // Limpiar timeout anterior si existe
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Después de un breve delay, hacer zoom al nuevo vehículo
      timeoutRef.current = setTimeout(() => {
        // Verificar que todavía estamos en el mismo vehículo seleccionado
        if (currentSelectedId === selectedDriverId) {
          // Buscar el marcador usando las referencias guardadas
          const mapMarkerRefs = (map as any).markerRefs as
            | Map<string, L.Marker>
            | undefined;
          const marker = mapMarkerRefs?.get(currentSelectedId);

          if (marker) {
            marker.openPopup();
            map.setView(
              [currentSelectedLocation.lat, currentSelectedLocation.lng],
              15,
              {
                animate: true,
                duration: 0.3,
              },
            );
          } else {
            // Fallback: buscar el marcador por posición
            map.eachLayer((layer: any) => {
              if (layer instanceof L.Marker) {
                const latLng = layer.getLatLng();
                if (
                  Math.abs(latLng.lat - currentSelectedLocation.lat) < 0.0001 &&
                  Math.abs(latLng.lng - currentSelectedLocation.lng) < 0.0001
                ) {
                  layer.openPopup();
                  if (!(map as any).markerRefs) {
                    (map as any).markerRefs = new Map();
                  }
                  (map as any).markerRefs.set(currentSelectedId, layer);
                }
              }
            });

            map.setView(
              [currentSelectedLocation.lat, currentSelectedLocation.lng],
              15,
              {
                animate: true,
                duration: 0.3,
              },
            );
          }
        }
        timeoutRef.current = null;
      }, 250);

      // Actualizar la referencia
      previousDriverIdRef.current = selectedDriverId;
    } else {
      // Primera selección o misma selección
      const mapMarkerRefs = (map as any).markerRefs as
        | Map<string, L.Marker>
        | undefined;
      const marker = mapMarkerRefs?.get(selectedDriverId);

      if (marker) {
        marker.openPopup();
        // Hacer zoom al vehículo seleccionado
        map.setView(
          [selectedDriver.location.lat, selectedDriver.location.lng],
          15,
          {
            animate: true,
            duration: 0.3,
          },
        );
      } else {
        // Fallback: buscar el marcador por posición
        map.eachLayer((layer: any) => {
          if (layer instanceof L.Marker) {
            const latLng = layer.getLatLng();
            if (
              Math.abs(latLng.lat - selectedDriver.location!.lat) < 0.0001 &&
              Math.abs(latLng.lng - selectedDriver.location!.lng) < 0.0001
            ) {
              layer.openPopup();
              if (!(map as any).markerRefs) {
                (map as any).markerRefs = new Map();
              }
              (map as any).markerRefs.set(selectedDriverId, layer);
            }
          }
        });

        // Hacer zoom al vehículo seleccionado
        map.setView(
          [selectedDriver.location.lat, selectedDriver.location.lng],
          15,
          {
            animate: true,
            duration: 0.3,
          },
        );
      }
    }

    previousDriverIdRef.current = selectedDriverId;

    // Limpiar timeout al desmontar o cambiar
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [selectedDriverId, drivers, map]);

  return null;
}

export default function FleetMap({
  drivers,
  interactive = true,
  className,
  selectedDriverId,
  onDriverDeselect,
}: FleetMapProps) {
  const mapRef = useRef<L.Map | null>(null);

  const activeDrivers = useMemo(
    () =>
      drivers.filter((d) => d.location && typeof d.location.lat === "number"),
    [drivers],
  );

  // This useEffect will handle the cleanup of the map instance.
  useEffect(() => {
    // The return function of useEffect is the cleanup function.
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []); // Empty dependency array means this runs once on mount and cleanup on unmount.

  return (
    <div
      className={cn(
        "h-full w-full bg-slate-900 overflow-hidden relative z-0",
        className,
        interactive ? "rounded-2xl" : "",
      )}
    >
      <MapContainer
        center={CENTER}
        zoom={11}
        style={{ height: "100%", width: "100%", zIndex: 0 }}
        scrollWheelZoom={interactive}
        zoomControl={interactive}
        dragging={interactive}
        doubleClickZoom={interactive}
        boxZoom={interactive}
        keyboard={interactive}
        attributionControl={interactive}
        ref={mapRef}
      >
        {/* Usamos un mapa oscuro (CartoDB Dark Matter) para que se vea profesional de fondo */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <MapResizeHandler />
        <MapBounds drivers={activeDrivers} />
        {interactive && (
          <SelectedDriverHandler
            selectedDriverId={selectedDriverId}
            drivers={activeDrivers}
            onDriverDeselect={onDriverDeselect}
          />
        )}

        {activeDrivers.map((driver) => {
          const isSelected = selectedDriverId === driver.id;
          return (
            <Marker
              key={driver.id}
              position={[driver.location!.lat, driver.location!.lng]}
              icon={createDriverIcon(driver, isSelected)}
              eventHandlers={{
                add: (e) => {
                  // Guardar referencia al marcador cuando se agrega al mapa
                  const marker = e.target as L.Marker;
                  // Usar getMap() en lugar de _map para evitar error de TypeScript
                  const map = (marker as any).getMap
                    ? (marker as any).getMap()
                    : (marker as any)._map;
                  if (map) {
                    if (!(map as any).markerRefs) {
                      (map as any).markerRefs = new Map();
                    }
                    (map as any).markerRefs.set(driver.id, marker);
                  }
                },
              }}
            >
              {interactive && (
                <Popup
                  className="custom-popup"
                  closeButton={true}
                  eventHandlers={{
                    remove: () => {
                      // Cuando se cierra el popup, deseleccionar el vehículo
                      if (onDriverDeselect && selectedDriverId === driver.id) {
                        onDriverDeselect();
                      }
                    },
                  }}
                >
                  <div className="p-2 min-w-[180px]">
                    <div className="font-bold text-sm text-slate-800 mb-1">
                      {driver.nombre}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <Truck className="h-3 w-3" />
                      <span>{driver.vehiculo}</span>
                    </div>
                    <div className="flex justify-between items-center border-t pt-2 mt-1">
                      <Badge
                        variant={
                          driver.estado === "activo"
                            ? "success"
                            : driver.estado === "en_ruta"
                              ? "info"
                              : driver.estado === "mantenimiento"
                                ? "warning"
                                : "neutral"
                        }
                        className="text-[10px] px-1.5 h-5"
                      >
                        {driver.estado.toUpperCase()}
                      </Badge>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400">
                        <MapPin className="h-3 w-3" />
                        {driver.location?.lastUpdated?.split(" ")[0]}
                      </div>
                    </div>
                  </div>
                </Popup>
              )}
            </Marker>
          );
        })}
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
=======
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
  // Asegurar que hay datos antes de renderizar marcadores
  const activeDrivers = drivers.filter(d => d.location && typeof d.location.lat === 'number');

  return (
    <div className={cn("h-full w-full bg-slate-900 overflow-hidden relative z-0", className, interactive ? "rounded-2xl" : "")}>
        <MapContainer 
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    </div>
  );
}
