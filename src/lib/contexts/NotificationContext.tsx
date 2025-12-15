
"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

export type NotificationType = 'warning' | 'info' | 'error' | 'success';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: string;
  read: boolean;
  link?: string;
}

interface NotificationContextType {
  notifications: AppNotification[];
  unreadCount: number;
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  // Cargar notificaciones guardadas al iniciar
  useEffect(() => {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('carga360_inapp_notifications');
        if (stored) {
            try { setNotifications(JSON.parse(stored)); } catch(e) {}
        }
    }
  }, []);

  // Guardar cambios en localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('carga360_inapp_notifications', JSON.stringify(notifications));
    }
  }, [notifications]);

  const addNotification = (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    setNotifications(prev => {
        // Evitar duplicados exactos si aún no se han leído (para no spammear al usuario con la misma alerta)
        const exists = prev.some(n => n.title === notif.title && n.message === notif.message && !n.read);
        if (exists) return prev;

        const newNotif: AppNotification = {
            ...notif,
            id: Date.now().toString() + Math.random().toString().slice(2),
            timestamp: new Date().toISOString(),
            read: false
        };
        return [newNotif, ...prev];
    });
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAsRead, markAllAsRead, clearAll }}>
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotifications debe usarse dentro de un NotificationProvider");
  return context;
};
