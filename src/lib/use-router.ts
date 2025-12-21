"use client";

import { useRouter as useNextRouter } from 'next/navigation';
import { useEffect } from 'react';

// Custom hook that uses Next.js router
// This works with Next.js App Router
export const useRouter = () => {
  // Use Next.js router - must be at top level
  const nextRouter = useNextRouter();
  
  return {
    push: (href: string) => {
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
