<<<<<<< HEAD
"use client";

import NextLink from 'next/link';
import { cn } from './utils';

// Wrapper around next/link for compatibility
export default function Link({ className, children, href, onClick, suppressHydrationWarning, ...props }: any) {
  return (
    <NextLink 
      href={href} 
      onClick={onClick} 
      className={cn(className, "cursor-pointer")} 
      suppressHydrationWarning={suppressHydrationWarning}
      {...props}
    >
      {children}
    </NextLink>
=======

import React from 'react';
import { cn } from './utils';

// Replaces next/link for client-side event routing
export default function Link({ className, children, href, onClick, ...props }: any) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) onClick(e);
    
    const event = new CustomEvent('navigate', { detail: href });
    window.dispatchEvent(event);
  };

  return (
    <a href={href} onClick={handleClick} className={cn(className, "cursor-pointer")} {...props}>
      {children}
    </a>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  );
}
