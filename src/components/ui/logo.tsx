
import React from "react";
import { cn } from "../../lib/utils";

interface LogoProps extends React.ComponentProps<"svg"> {
  className?: string;
  lightMode?: boolean; // Forced light mode (e.g. for print)
}

export function LogoIcon({ className, lightMode = false, ...props }: LogoProps) {
  // Use currentColor so it adapts to parent text color automatically
  // In our global CSS, text-foreground handles the switch
  const strokeColor = lightMode ? "#FFFFFF" : "currentColor";
  
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 50 50"
      fill="none"
      className={cn("h-10 w-10 text-slate-800 dark:text-white", className)}
      {...props}
    >
      {/* Outer Ring */}
      <circle 
        cx="25" 
        cy="25" 
        r="20" 
        stroke={strokeColor} 
        strokeWidth="4" 
      />
      
      {/* Curved Path */}
      <path 
        d="M17 33 Q 28 33 33 17" 
        stroke={strokeColor} 
        strokeWidth="4" 
        strokeLinecap="round" 
      />
      
      {/* Orange Dot - Always Orange */}
      <circle 
        cx="33" 
        cy="17" 
        r="4" 
        fill="#EB590C" 
        stroke="none"
      />
    </svg>
  );
}

export function LogoFull({ className, lightMode = false }: { className?: string, lightMode?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)} suppressHydrationWarning>
      <LogoIcon className={cn("h-8 w-8", lightMode ? "" : "text-slate-800 dark:text-white")} lightMode={lightMode} />
      <span className={cn(
        "font-bold text-xl tracking-tight transition-colors",
        lightMode ? "text-white" : "text-slate-800 dark:text-foreground"
      )}>
        Carga360
      </span>
    </div>
  );
}
