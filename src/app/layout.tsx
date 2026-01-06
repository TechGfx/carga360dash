<<<<<<< HEAD
import React from "react";
import { cn } from "../lib/utils";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { ThemeProvider } from "../lib/contexts/ThemeContext";
import { Toaster } from "@/components/ui/toaster";
=======

import React from "react";
import { cn } from "../lib/utils";
import "./globals.css";
import { ThemeProvider } from "../lib/contexts/ThemeContext";
>>>>>>> 9512943437e087233e544770178480df0f8c6177

export const metadata = {
  title: "Carga360",
  description: "Plataforma de gestión logística inteligente",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
<<<<<<< HEAD
      <body
        className={cn(
          "min-h-screen bg-background text-foreground font-sans antialiased",
        )}
        suppressHydrationWarning
      >
        <ThemeProvider defaultTheme="light" storageKey="carga360-theme">
          {children}
          <Toaster />
        </ThemeProvider>{" "}
=======
      <body className={cn(
          "min-h-screen bg-background text-foreground font-sans antialiased"
        )}
      >
        <ThemeProvider defaultTheme="light" storageKey="carga360-theme">
            {children}
        </ThemeProvider>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      </body>
    </html>
  );
}
