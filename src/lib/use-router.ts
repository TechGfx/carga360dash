<<<<<<< HEAD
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
=======

// Custom hook to mimic Next.js useRouter in a client-side manual routing environment
// This replaces 'next/navigation' for the index.tsx entry point setup
export const useRouter = () => {
  const push = (href: string) => {
    // Dispatch event that index.tsx listens to
    const event = new CustomEvent('navigate', { detail: href });
    window.dispatchEvent(event);
  };

  return {
    push,
    replace: push, // mimic replace with push for this simple router
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    refresh: () => {
        // Optional: Trigger a refresh event if needed, or no-op
    },
    prefetch: () => {}, // No-op
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  };
};
