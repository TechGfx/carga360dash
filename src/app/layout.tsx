
import React from "react";
import { cn } from "../lib/utils";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { ThemeProvider } from "../lib/contexts/ThemeContext";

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
      <body className={cn(
          "min-h-screen bg-background text-foreground font-sans antialiased"
        )}
        suppressHydrationWarning
      >
        <ThemeProvider defaultTheme="light" storageKey="carga360-theme">
            {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
