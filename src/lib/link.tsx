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
  );
}
