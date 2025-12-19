
"use client";

import { useEffect, useRef } from "react";
import { getVehicles } from "../../lib/services/vehicles";
import { getManifests } from "../../lib/services/manifests";
import { Vehicle } from "../../types/vehicle";
import { Manifest } from "../../types/manifest";
import { useNotifications } from "../../lib/contexts/NotificationContext";

export function NotificationMonitor() {
  const hasCheckedRef = useRef(false);
  const retryCountRef = useRef(0);
  const { addNotification } = useNotifications();

  useEffect(() => {
    if (typeof window === "undefined") return;
    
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
          getVehicles(),
          getManifests()
        ]);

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
  }, [addNotification]);

  return null;
}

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
            }
        }
    });
}
