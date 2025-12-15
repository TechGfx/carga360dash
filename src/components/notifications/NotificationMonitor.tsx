
"use client";

import { useEffect, useRef } from "react";
import { getVehicles } from "../../lib/services/vehicles";
import { getManifests } from "../../lib/services/manifests";
import { Vehicle } from "../../types/vehicle";
import { Manifest } from "../../types/manifest";
import { useNotifications, NotificationType } from "../../lib/contexts/NotificationContext";

export function NotificationMonitor() {
  const hasCheckedRef = useRef(false);
  const { addNotification } = useNotifications();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (hasCheckedRef.current) return;
    hasCheckedRef.current = true;

    const checkAlerts = async () => {
      // 1. Obtener Ajustes
      const savedSettings = localStorage.getItem('carga360_settings_notifications');
      const settings = savedSettings ? JSON.parse(savedSettings) : { soatAlertDays: 15 };

      try {
        const [vehicles, manifests] = await Promise.all([
          getVehicles(),
          getManifests()
        ]);

        // 2. Chequeos
        checkVehicleExpirations(vehicles, settings.soatAlertDays || 15, addNotification);
        checkManifestStatus(manifests, addNotification);

      } catch (error) {
        console.error("Error en monitor de notificaciones:", error);
      }
    };

    const timer = setTimeout(checkAlerts, 2000);
    const interval = setInterval(checkAlerts, 3600000); // Cada hora

    return () => {
        clearTimeout(timer);
        clearInterval(interval);
    };
  }, [addNotification]);

  return null;
}

// --- LOGICA DE NEGOCIO ---

function checkVehicleExpirations(
    vehicles: Vehicle[], 
    alertDaysThreshold: number,
    addNotification: (n: any) => void
) {
  const today = new Date();
  
  vehicles.forEach(vehicle => {
    // Helper para procesar fechas
    const checkDate = (dateStr: string, label: string, type: NotificationType = 'warning') => {
        if (!dateStr) return;
        const date = new Date(dateStr);
        const diffTime = date.getTime() - today.getTime();
        const daysDiff = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (daysDiff <= alertDaysThreshold) {
            const isExpired = daysDiff < 0;
            const title = isExpired ? `🚨 ${label} VENCIDO: ${vehicle.placa}` : `⚠️ ${label} Vence pronto: ${vehicle.placa}`;
            const msg = isExpired 
                ? `El ${label} venció hace ${Math.abs(daysDiff)} días. ¡Gestionar inmediatamente!`
                : `Quedan ${daysDiff} días para el vencimiento del ${label}.`;

            // 1. Notificación en App (Campana)
            addNotification({
                title,
                message: msg,
                type: isExpired ? 'error' : 'warning',
                link: '/dashboard/vehicles'
            });

            // 2. Notificación Navegador (Si hay permisos)
            triggerBrowserNotification(title, msg, `alert-${label}-${vehicle.id}`);
        }
    };

    checkDate(vehicle.vencimiento_soat, 'SOAT');
    checkDate(vehicle.vencimiento_tecnomecanica, 'Tecnomecánica');
  });
}

function checkManifestStatus(manifests: Manifest[], addNotification: (n: any) => void) {
    const today = new Date();
    
    manifests.forEach(m => {
        if (m.estado === 'en_transito') {
            const emissionDate = new Date(m.fecha_emision);
            const daysOpen = Math.ceil((today.getTime() - emissionDate.getTime()) / (1000 * 60 * 60 * 24));
            
            if (daysOpen > 3) {
                const title = `🚛 Manifiesto Abierto > 72h`;
                const msg = `El manifiesto ${m.numero_manifiesto} lleva ${daysOpen} días en tránsito. Verificar cierre.`;
                
                addNotification({
                    title,
                    message: msg,
                    type: 'info',
                    link: '/dashboard/manifests'
                });
                
                triggerBrowserNotification(title, msg, `alert-man-${m.id}`);
            }
        }
    });
}

// --- HELPER BROWSER ---
function triggerBrowserNotification(title: string, body: string, tagId: string) {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;

    // Evitar spam diario de la misma alerta en el navegador
    const storageKey = `carga360_browser_notified_${tagId}`;
    const lastNotified = localStorage.getItem(storageKey);
    const now = new Date().toDateString();

    if (lastNotified === now) return;

    new Notification(title, {
        body: body,
        icon: '/favicon.ico',
        tag: tagId
    });

    localStorage.setItem(storageKey, now);
}
