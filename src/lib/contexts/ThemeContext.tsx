
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}

interface ThemeProviderState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const initialState: ThemeProviderState = {
  theme: "light",
  setTheme: () => null,
  toggleTheme: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "vite-ui-theme",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedTheme = localStorage.getItem(storageKey) as Theme;
    if (storedTheme) {
        setTheme(storedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setTheme("dark");
    }
  }, [storageKey]);

  useEffect(() => {
<<<<<<< HEAD
    if (!mounted) return;
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem(storageKey, theme);
<<<<<<< HEAD
  }, [theme, storageKey, mounted]);
=======
  }, [theme, storageKey]);
>>>>>>> 9512943437e087233e544770178480df0f8c6177

  const toggleTheme = () => {
      setTheme(prev => prev === "light" ? "dark" : "light");
  };

<<<<<<< HEAD
  // Retornar el contenido con el tema por defecto durante la hidratación para evitar diferencias
  // El useEffect se encargará de actualizar el tema real después de montar

  return (
    <ThemeProviderContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeProviderContext.Provider>
  );
};
=======
  if (!mounted) {
      return null;
  }

  return (
    <ThemeProviderContext.Provider value={{ theme, setTheme, toggleTheme }} {...{ value: { theme, setTheme, toggleTheme } }}>
      {children}
    </ThemeProviderContext.Provider>
  );
}
>>>>>>> 9512943437e087233e544770178480df0f8c6177

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
