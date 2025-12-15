
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import RootLayout from './src/app/layout';
import DashboardLayout from './src/app/dashboard/layout';
import DashboardPage from './src/app/dashboard/page';
import DriversPage from './src/app/dashboard/drivers/page';
import RoutesPage from './src/app/dashboard/routes/page';
import VehiclesPage from './src/app/dashboard/vehicles/page';
// New Pages
import ManifestsPage from './src/app/dashboard/manifests/page';
import RemesasPage from './src/app/dashboard/remesas/page'; 
import InvoicingPage from './src/app/dashboard/invoicing/page'; 
import SettingsPage from './src/app/dashboard/settings/page';
import MaintenancePage from './src/app/dashboard/maintenance/page';
import AssistantPage from './src/app/dashboard/assistant/page'; 
import ReportsPage from './src/app/dashboard/reportes/page'; 
// Public Pages
import TrackingPage from './src/app/tracking/page';
// Auth
import LoginPage from './src/app/(auth)/login/page';
import { createClient } from './src/lib/supabase';
import { Loader2 } from 'lucide-react';

const App = () => {
  // 1. Initialize with actual browser path to prevent reset on reload
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname + window.location.search;
    }
    return '/';
  });

  useEffect(() => {
    const handleNavigate = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const path = customEvent.detail;
      // Update browser URL without reload
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo(0, 0);
    };

    // Handle browser Back/Forward buttons
    const handlePopState = () => {
      setCurrentPath(window.location.pathname + window.location.search);
    };

    window.addEventListener('navigate', handleNavigate);
    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('navigate', handleNavigate);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    if (currentPath === '/logout') {
      const supabase = createClient();
      localStorage.removeItem("userEmail");
      
      supabase.auth.signOut().then(() => {
        const event = new CustomEvent('navigate', { detail: '/login' });
        window.dispatchEvent(event);
      });
    }
  }, [currentPath]);

  // 2. Normalize path: remove query params (?), trailing slashes, and lowercase for matching
  const cleanPath = currentPath.split('?')[0]; 
  const normalizedPathRaw = cleanPath.endsWith('/') && cleanPath.length > 1 
    ? cleanPath.slice(0, -1) 
    : cleanPath;
  const normalizedPath = normalizedPathRaw.toLowerCase();

  console.log("Router Path:", normalizedPath); // Debugging check

  let content;
  
  // --- ROUTING LOGIC (STRICT ORDER) ---

  if (normalizedPath === '/logout') {
    content = (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Cerrando sesión...</p>
        </div>
      </div>
    );
  } else if (normalizedPath === '/tracking') {
    content = <TrackingPage />;
  } 
  
  // --- PRIORITY MODULES (Check Invoicing FIRST) ---
  
  else if (normalizedPath === '/dashboard/invoicing' || normalizedPath.startsWith('/dashboard/invoicing/')) {
    content = (
      <DashboardLayout>
        <InvoicingPage />
      </DashboardLayout>
    );
  } 
  
  // --- OTHER MODULES ---
  
  else if (normalizedPath.includes('/drivers') || normalizedPath.includes('/conductores')) {
    content = (
      <DashboardLayout>
        <DriversPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/routes') || normalizedPath.includes('/rutas')) {
    content = (
      <DashboardLayout>
        <RoutesPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/vehicles') || normalizedPath.includes('/vehiculos')) {
    content = (
      <DashboardLayout>
        <VehiclesPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/manifests')) {
    content = (
      <DashboardLayout>
        <ManifestsPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/remesas') || normalizedPath.includes('/shipments')) { 
    content = (
      <DashboardLayout>
        <RemesasPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/maintenance')) {
    content = (
      <DashboardLayout>
        <MaintenancePage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/assistant')) { 
    content = (
      <DashboardLayout>
        <AssistantPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/reportes')) { 
    content = (
      <DashboardLayout>
        <ReportsPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/settings') || normalizedPath.includes('/configuracion')) {
    content = (
      <DashboardLayout>
        <SettingsPage />
      </DashboardLayout>
    );
  } 
  
  // --- FALLBACK DASHBOARD ---
  // Only matches if path starts with /dashboard AND none of the above matched
  else if (normalizedPath.startsWith('/dashboard')) {
    content = (
      <DashboardLayout>
        <DashboardPage />
      </DashboardLayout>
    );
  } else {
    // Default / Login
    content = <LoginPage />;
  }

  return (
    <RootLayout>
      {content}
    </RootLayout>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
