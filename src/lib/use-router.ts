"use client";

import { useRouter as useNextRouter } from 'next/navigation';
import { useEffect } from 'react';

// Custom hook that uses Next.js router
// This works with Next.js App Router
export const useRouter = () => {
  // #region agent log
  useEffect(() => {
    fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'src/lib/use-router.ts:9',message:'useRouter hook called',data:{hasWindow:typeof window !== 'undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'G'})}).catch(()=>{});
  }, []);
  // #endregion

  // Use Next.js router - must be at top level
  const nextRouter = useNextRouter();
  
  // #region agent log
  useEffect(() => {
    fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'src/lib/use-router.ts:18',message:'Next.js router obtained successfully',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'G'})}).catch(()=>{});
  }, []);
  // #endregion
  
  return {
    push: (href: string) => {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5cb6cfb-6494-4ec2-965f-c2f9206d6ce7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'src/lib/use-router.ts:25',message:'Router.push called',data:{href},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'G'})}).catch(()=>{});
      // #endregion
      nextRouter.push(href);
    },
    replace: (href: string) => {
      nextRouter.replace(href);
    },
    back: () => {
      nextRouter.back();
    },
    forward: () => {
      // Next.js router doesn't have forward, use window
      if (typeof window !== 'undefined') {
        window.history.forward();
      }
    },
    refresh: () => {
      nextRouter.refresh();
    },
    prefetch: (href: string) => {
      nextRouter.prefetch(href);
    },
  };
};
