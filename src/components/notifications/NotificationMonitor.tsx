
"use client";

import { useEffect, useRef } from "react";
import { getVehicles } from "../../lib/services/vehicles";
import { getManifests } from "../../lib/services/manifests";
import { Vehicle } from "../../types/vehicle";
import { Manifest } from "../../types/manifest";
<<<<<<< HEAD
import { useNotifications } from "../../lib/contexts/NotificationContext";

export function NotificationMonitor() {
  const hasCheckedRef = useRef(false);
  const retryCountRef = useRef(0);
=======
import { useNotifications, NotificationType } from "../../lib/contexts/NotificationContext";

export function NotificationMonitor() {
  const hasCheckedRef = useRef(false);
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  const { addNotification } = useNotifications();

  useEffect(() => {
    if (typeof window === "undefined") return;
<<<<<<< HEAD
    
    // Si ya chequeamos con éxito, no repetimos
    if (hasCheckedRef.current) return;

    const checkAlerts = async () => {
      try {
        // 1. Obtener configuración
        const savedSettings = localStorage.getItem('carga360_settings_notifications');
        const settings = savedSettings ? JSON.parse(savedSettings) : { soatAlertDays: 1000 };
        const threshold = settings.soatAlertDays || 1000;

        // 2. Intentar obtener datos de Supabase
        const [allVehicles, manifests] = await Promise.all([
=======
    if (hasCheckedRef.current) return;
    hasCheckedRef.current = true;

    const checkAlerts = async () => {
      // 1. Obtener Ajustes
      const savedSettings = localStorage.getItem('carga360_settings_notifications');
      const settings = savedSettings ? JSON.parse(savedSettings) : { soatAlertDays: 15 };

      try {
        const [vehicles, manifests] = await Promise.all([
>>>>>>> 9512943437e087233e544770178480df0f8c6177
          getVehicles(),
          getManifests()
        ]);

<<<<<<< HEAD
        // Log de éxito solicitado
        console.log("✅ [Carga360] Conexión con base de datos establecida.");
        hasCheckedRef.current = true;

        // 3. Filtrar datos reales
        const mockPlates = ['WXZ-123', 'EQR-987', 'TPL-456', 'SXM-001', 'JJL-555'];
        const realVehicles = allVehicles.filter(v => !mockPlates.includes(v.placa));

        if (realVehicles.length > 0) {
            processVehicleExpirations(realVehicles, threshold, addNotification);
        }
        
        processManifestAlerts(manifests, addNotification);

      } catch (error) {
        // Silenciamos los errores de bloqueo de Brave/uBlock después de agotar reintentos
        if (retryCountRef.current < 3) {
            retryCountRef.current++;
            setTimeout(checkAlerts, 5000); 
        }
        // Ya no se muestra el console.error de "no pudo iniciar"
      }
    };

    // Iniciamos después de un breve delay para permitir que el resto de la app cargue
    const timer = setTimeout(checkAlerts, 3000);
    return () => clearTimeout(timer);
=======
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  }, [addNotification]);

  return null;
}

<<<<<<< HEAD
function processVehicleExpirations(vehicles: Vehicle[], threshold: number, add: any) {
  const today = new Date();
  
  vehicles.forEach(v => {
    const runCheck = (dateStr: string, label: string) => {
        if (!dateStr) return;
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return;

        const diffDays = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays <= threshold) {
            const isExp = diffDays < 0;
            const title = isExp ? `🚨 ${label} VENCIDO: ${v.placa}` : `⚠️ ${label} por vencer: ${v.placa}`;
            const msg = isExp ? `Expiró hace ${Math.abs(diffDays)} días.` : `Vence en ${diffDays} días (${dateStr}).`;

            add({
                title,
                message: msg,
                type: isExp ? 'error' : 'warning',
                link: '/dashboard/vehicles'
            });

            if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
                const tag = `v-${label}-${v.id}`;
                if (!localStorage.getItem(`notified_${tag}`)) {
                    try {
                        new Notification(title, { body: msg });
                        localStorage.setItem(`notified_${tag}`, new Date().toDateString());
                    } catch (e) {}
                }
            }
        }
    };

    runCheck(v.vencimiento_soat, 'SOAT');
    runCheck(v.vencimiento_tecnomecanica, 'Tecnomecánica');
  });
}

function processManifestAlerts(manifests: Manifest[], add: any) {
    const today = new Date();
    manifests.forEach(m => {
        if (m.estado === 'en_transito') {
            const start = new Date(m.fecha_emision);
            const days = Math.ceil((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
            if (days > 3) {
                add({
                    title: `🚛 Manifiesto Demorado`,
                    message: `El viaje ${m.numero_manifiesto} lleva ${days} días abierto.`,
                    type: 'info',
                    link: '/dashboard/manifests'
                });
=======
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
            }
        }
    });
}
<<<<<<< HEAD
=======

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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
