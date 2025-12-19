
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
import HRPage from './src/app/dashboard/hr/page';
import CostsPage from './src/app/dashboard/costs/page';
import WalletPage from './src/app/dashboard/wallet/page'; 
import CompliancePage from './src/app/dashboard/compliance/page'; // NEW
// Public Pages
import TrackingPage from './src/app/tracking/page';
// Auth
import LoginPage from './src/app/login/page';
import { createClient } from './src/lib/supabase';
import { Loader2 } from 'lucide-react';

const App = () => {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:29',message:'App component initialized',data:{hasWindow:typeof window !== 'undefined',currentHash:typeof window !== 'undefined' ? window.location.hash : 'no window'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
  // #endregion
  // 1. Initialize from Hash to avoid path issues in sandboxed environments
  // If hash is empty (e.g. site root), default to '/'
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.hash.slice(1) || '/';
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:36',message:'Initial path set from hash',data:{initialPath:path,hash:window.location.hash,pathname:window.location.pathname},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
      // #endregion
      return path;
    }
    return '/';
  });

  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:39',message:'Setting up event listeners for navigation',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    const handleNavigate = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const path = customEvent.detail;
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:42',message:'Navigate event received',data:{path},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      // Update State immediately
      setCurrentPath(path);
      
      // Update Browser URL using Hash (Safe for Blobs/Iframes)
      // This will set the URL to something like https://.../#/dashboard
      window.location.hash = path;
      window.scrollTo(0, 0);
    };

    const handleHashChange = () => {
      // Handle browser Back/Forward buttons or manual hash changes
      const newPath = window.location.hash.slice(1) || '/';
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:57',message:'Hash change event received',data:{newPath},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      setCurrentPath(newPath);
    };

    window.addEventListener('navigate', handleNavigate);
    window.addEventListener('hashchange', handleHashChange);
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:65',message:'Event listeners registered successfully',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    return () => {
      window.removeEventListener('navigate', handleNavigate);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (currentPath === '/logout' || currentPath.includes('/logout')) {
      const supabase = createClient();
      localStorage.removeItem("userEmail");
      
      supabase.auth.signOut().then(() => {
        // Redirect to login via event
        const event = new CustomEvent('navigate', { detail: '/login' });
        window.dispatchEvent(event);
      });
    }
  }, [currentPath]);

  // 2. Normalize path (Clean up queries if present in hash)
  const cleanPath = currentPath.split('?')[0]; 
  const normalizedPath = cleanPath.toLowerCase();

  console.log("Router Path:", normalizedPath); 

  let content: React.ReactNode = null;
  
  // --- ROUTING LOGIC ---

  if (normalizedPath.endsWith('/logout')) {
    content = (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Cerrando sesión...</p>
        </div>
      </div>
    );
  } else if (normalizedPath.includes('/tracking')) {
    content = <TrackingPage />;
  } 
  
  // --- DASHBOARD MODULES ---
  
  else if (normalizedPath.includes('/dashboard/invoicing')) {
    content = (
      <DashboardLayout>
        <InvoicingPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/drivers') || normalizedPath.includes('/conductores')) {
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
  } else if (normalizedPath.includes('/dashboard/hr') || normalizedPath.includes('/rrhh')) {
    content = (
      <DashboardLayout>
        <HRPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/dashboard/costs') || normalizedPath.includes('/costos')) {
    content = (
      <DashboardLayout>
        <CostsPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/dashboard/wallet') || normalizedPath.includes('/cartera')) {
    content = (
      <DashboardLayout>
        <WalletPage />
      </DashboardLayout>
    );
  } else if (normalizedPath.includes('/dashboard/compliance') || normalizedPath.includes('/laft')) {
    content = (
      <DashboardLayout>
        <CompliancePage />
      </DashboardLayout>
    );
  }
  
  // --- FALLBACK DASHBOARD ---
  else if (normalizedPath.includes('/dashboard')) {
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
    <RootLayout>{content}</RootLayout>
  );
};

// #region agent log
fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:209',message:'Attempting to mount React - checking for root element',data:{hasWindow:typeof window !== 'undefined',rootExists:typeof document !== 'undefined' && !!document.getElementById('root')},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
// #endregion
const rootElement = document.getElementById('root');
if (!rootElement) {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:212',message:'ERROR: root element not found',data:{bodyHTML:typeof document !== 'undefined' ? document.body?.innerHTML?.substring(0,200) : 'no document'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
  // #endregion
  console.error('Root element not found!');
  throw new Error('Root element #root not found');
}
// #region agent log
fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:219',message:'Root element found, creating React root',data:{rootElementId:rootElement.id},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
// #endregion
const root = createRoot(rootElement);
// #region agent log
fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:222',message:'React root created, rendering App component',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
// #endregion
root.render(<App />);
// #region agent log
fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'index.tsx:225',message:'App component rendered successfully',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
// #endregion
