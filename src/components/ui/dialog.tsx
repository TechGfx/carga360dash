
"use client";

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Button } from './button';
import { cn } from '../../lib/utils';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  wrapperClassName?: string;
}

export function Dialog({ open, onOpenChange, children, className, contentClassName, wrapperClassName }: DialogProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Prevent body scroll when modal is open
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  if (!mounted || !open) return null;
  
  // Use Portal to render outside the current DOM hierarchy (fixing z-index issues with sidebar)
  return createPortal(
    <div className={cn("fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6", wrapperClassName)}>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" 
        onClick={() => onOpenChange(false)}
      />
      {/* Content - Changed bg-background from bg-white to support dark mode */}
      <div className={cn(
        "relative z-[10000] w-full max-w-lg rounded-lg bg-background shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-200 flex flex-col max-h-[90vh] border border-border",
        className 
      )}>
        <div className={cn("flex-1 overflow-y-auto p-6", contentClassName)}>
            {children}
        </div>
        <button 
            onClick={() => onOpenChange(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground z-10"
        >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
        </button>
      </div>
    </div>,
    document.body
  );
}

export function DialogContent({ children, className }: { children?: React.ReactNode, className?: string }) {
  return <div className={cn("grid gap-4", className)}>{children}</div>;
}

export function DialogHeader({ children, className }: { children?: React.ReactNode, className?: string }) {
  return <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)}>{children}</div>;
}

export function DialogTitle({ children, className }: { children?: React.ReactNode, className?: string }) {
  return <h3 className={cn("text-lg font-semibold leading-none tracking-tight", className)}>{children}</h3>;
}

export function DialogDescription({ children, className }: { children?: React.ReactNode, className?: string }) {
  return <p className={cn("text-sm text-muted-foreground", className)}>{children}</p>;
}

export function DialogFooter({ children, className }: { children?: React.ReactNode, className?: string }) {
  return <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)}>{children}</div>;
}
