<<<<<<< HEAD
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
=======

"use client";

import React, { useState } from "react";
import { useRouter } from "../../lib/use-router"; 
>>>>>>> 9512943437e087233e544770178480df0f8c6177
import { createClient } from "../../lib/supabase";
import { Button } from "../../components/ui/button";
import { LogoFull } from "../../components/ui/logo";
import { AlertCircle, Loader2, Lock, User } from "lucide-react";
import { ThemeToggle } from "../../components/ui/theme-toggle";

export default function LoginPage() {
<<<<<<< HEAD
=======
  const router = useRouter();
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
<<<<<<< HEAD
  const router = useRouter();
=======
>>>>>>> 9512943437e087233e544770178480df0f8c6177

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

<<<<<<< HEAD
    try {
      const supabase = createClient();
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (signInError) {
        setLoading(false);
        if (signInError.message.includes("Invalid login credentials")) {
          setError("Credenciales incorrectas.");
        } else {
          setError(signInError.message);
        }
        return;
      }

      if (!data.user) {
        throw new Error("No se pudo verificar el usuario. Intente de nuevo.");
      }

      // Login exitoso, ahora buscar el rol y tenant_id para redirigir correctamente.
      const { data: profile } = await supabase
        .from("profiles")
        .select("role, tenant_id")
        .eq("id", data.user.id)
        .single();

      if (profile && profile.tenant_id) {
        await supabase.auth.updateUser({
          data: {
            tenant_id: profile.tenant_id,
          },
        });
      }

      const redirectPath =
        profile?.role === "superadmin" ? "/admin" : "/dashboard";
      router.push(redirectPath);
      // No es necesario setLoading(false) porque la página va a cambiar.
    } catch (err: any) {
      setError(err?.message || "Error de conexión.");
=======
    const supabase = createClient();

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.includes("Invalid login credentials")) {
          setError("Credenciales incorrectas.");
        } else if (error.message.includes("Email not confirmed")) {
          setError("Correo no confirmado.");
        } else {
          setError(error.message);
        }
      } else {
        if (email) {
            localStorage.setItem("userEmail", email);
        }
        router.push("/dashboard");
      }
    } catch (err) {
      setError("Error de conexión.");
      console.error(err);
    } finally {
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center bg-slate-50 dark:bg-slate-950 font-sans overflow-hidden px-4 transition-colors duration-500">
<<<<<<< HEAD
      {/* Theme Toggle Positioned */}
      <div className="absolute top-4 right-4 z-50" suppressHydrationWarning>
        <ThemeToggle />
=======

      {/* Theme Toggle Positioned */}
      <div className="absolute top-4 right-4 z-50">
          <ThemeToggle />
>>>>>>> 9512943437e087233e544770178480df0f8c6177
      </div>

      {/* --- BACKGROUND BLOBS (Stronger in Light Mode, Subtle in Dark Mode) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Top Left - Orange (Brand) - Much stronger opacity in light mode (40%) vs dark (10%) */}
<<<<<<< HEAD
        <div
          className="absolute -top-[20%] -left-[10%] w-[700px] h-[700px] rounded-full bg-orange-500/40 dark:bg-orange-600/10 blur-[100px] animate-pulse"
          style={{ animationDuration: "8s" }}
        />

        {/* Bottom Right - Petrol Blue - Stronger contrast in light mode */}
        <div className="absolute -bottom-[20%] -right-[10%] w-[800px] h-[800px] rounded-full bg-[#0C4A6E]/40 dark:bg-[#0C4A6E]/20 blur-[100px]" />

=======
        <div className="absolute -top-[20%] -left-[10%] w-[700px] h-[700px] rounded-full bg-orange-500/40 dark:bg-orange-600/10 blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        
        {/* Bottom Right - Petrol Blue - Stronger contrast in light mode */}
        <div className="absolute -bottom-[20%] -right-[10%] w-[800px] h-[800px] rounded-full bg-[#0C4A6E]/40 dark:bg-[#0C4A6E]/20 blur-[100px]" />
        
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        {/* Scattered accents - Vivid in light mode */}
        <div className="absolute top-[30%] right-[15%] w-[300px] h-[300px] rounded-full bg-blue-400/30 dark:bg-blue-900/10 blur-[80px]" />
        <div className="absolute bottom-[20%] left-[15%] w-[250px] h-[250px] rounded-full bg-orange-400/30 dark:bg-orange-800/10 blur-[60px]" />
      </div>

      {/* --- LOGIN BOX --- */}
      <div className="relative z-10 w-full max-w-[420px] animate-in fade-in zoom-in-95 duration-500">
<<<<<<< HEAD
        <div className="rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-t from-[#0C4A6E]/25 via-white via-50% to-white dark:bg-none dark:bg-slate-900/60 border border-white/50 dark:border-white/10 ring-1 ring-black/5 dark:ring-white/5 backdrop-blur-xl">
          <div className="p-8 sm:p-10">
            <div
              className="flex flex-col items-center space-y-2 text-center mb-8"
              suppressHydrationWarning
            >
              <div className="mb-4 transform hover:scale-105 transition-transform duration-300">
                <LogoFull className="scale-110" />
=======
        
        {/* 
            GRADIENT UPDATE: 
            Light Mode: Linear gradient strictly from bottom (#0C4A6E) to middle (white). 
            Using 'via-white via-50%' forces the white to start at the vertical center.
        */}
        <div className="rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-t from-[#0C4A6E]/25 via-white via-50% to-white dark:bg-none dark:bg-slate-900/60 border border-white/50 dark:border-white/10 ring-1 ring-black/5 dark:ring-white/5 backdrop-blur-xl">

          <div className="p-8 sm:p-10">
            <div className="flex flex-col items-center space-y-2 text-center mb-8">
              <div className="mb-4 transform hover:scale-105 transition-transform duration-300">
                 <LogoFull className="scale-110" />
>>>>>>> 9512943437e087233e544770178480df0f8c6177
              </div>
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                Bienvenido de nuevo
              </h1>
              <p className="text-sm text-muted-foreground max-w-[280px]">
<<<<<<< HEAD
                Ingresa tus credenciales para acceder al sistema de gestión
                logística.
=======
                Ingresa tus credenciales para acceder al sistema de gestión logística.
>>>>>>> 9512943437e087233e544770178480df0f8c6177
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
<<<<<<< HEAD
              {error && (
=======
               {error && (
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-lg flex items-center gap-3 animate-in slide-in-from-top-2">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-4">
<<<<<<< HEAD
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wide ml-1">
                    Correo Electrónico
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground/60" />
                    <input
                      id="email"
                      type="email"
                      placeholder="usuario@carga360.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex h-11 w-full rounded-lg border border-input bg-background/50 px-4 pl-10 py-2 text-sm placeholder:text-muted-foreground/50 focus:border-[#0C4A6E] focus:outline-none focus:ring-4 focus:ring-[#0C4A6E]/10 transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div
                    className="flex items-center justify-between"
                    suppressHydrationWarning
                  >
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wide ml-1">
                      Contraseña
                    </label>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground/60" />
                    <input
                      id="password"
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="flex h-11 w-full rounded-lg border border-input bg-background/50 px-4 pl-10 py-2 text-sm placeholder:text-muted-foreground/50 focus:border-[#0C4A6E] focus:outline-none focus:ring-4 focus:ring-[#0C4A6E]/10 transition-all shadow-sm"
                    />
                  </div>
                </div>
=======
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wide ml-1">
                        Correo Electrónico
                    </label>
                    <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground/60" />
                        <input
                          id="email"
                          type="email"
                          placeholder="usuario@carga360.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="flex h-11 w-full rounded-lg border border-input bg-background/50 px-4 pl-10 py-2 text-sm placeholder:text-muted-foreground/50 focus:border-[#0C4A6E] focus:outline-none focus:ring-4 focus:ring-[#0C4A6E]/10 transition-all shadow-sm"
                        />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wide ml-1">
                            Contraseña
                        </label>
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground/60" />
                        <input
                          id="password"
                          type="password"
                          required
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="flex h-11 w-full rounded-lg border border-input bg-background/50 px-4 pl-10 py-2 text-sm placeholder:text-muted-foreground/50 focus:border-[#0C4A6E] focus:outline-none focus:ring-4 focus:ring-[#0C4A6E]/10 transition-all shadow-sm"
                        />
                    </div>
                  </div>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
              </div>

              <Button
                className="w-full h-12 text-base font-bold shadow-lg shadow-[#0C4A6E]/20 hover:shadow-[#0C4A6E]/40 hover:scale-[1.02] transition-all mt-4 bg-[#0C4A6E] hover:bg-[#09354f] text-white"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Verificando...
                  </>
                ) : (
                  "Iniciar Sesión"
                )}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-border text-center">
<<<<<<< HEAD
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Plataforma Carga360 v1.0
              </p>
            </div>
          </div>

          {/* Flat Orange Line */}
          <div className="h-1.5 w-full bg-orange-500" />
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          ¿Olvidaste tu contraseña? Contacta al soporte técnico.
=======
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                    Plataforma Carga360 v1.0
                </p>
            </div>

          </div>
          
          {/* Flat Orange Line */}
          <div className="h-1.5 w-full bg-orange-500" />
        </div>
        
        <p className="text-center text-xs text-muted-foreground mt-8">
            ¿Olvidaste tu contraseña? Contacta al soporte técnico.
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        </p>
      </div>
    </div>
  );
}
