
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
  );
}
