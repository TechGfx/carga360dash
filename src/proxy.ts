import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// NOTE: Usar variables de entorno es la mejor práctica, pero se usan valores directos para mantener la consistencia del proyecto actual.
const supabaseUrl = "https://vcookbbebnfalcenwkdk.supabase.co";
const supabaseAnonKey = "sb_publishable_PXvwOuyRxUcTvdLEeQFzbA_Yt8c12b5";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        request.cookies.set({ name, value, ...options });
        response = NextResponse.next({
          request: { headers: request.headers },
        });
        response.cookies.set({ name, value, ...options });
      },
      remove(name: string, options: CookieOptions) {
        request.cookies.set({ name, value: "", ...options });
        response = NextResponse.next({
          request: { headers: request.headers },
        });
        response.cookies.set({ name, value: "", ...options });
      },
    },
  });

  // Refresca la sesión si ha expirado
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirección si no hay usuario o si intenta acceder a /login estando ya logueado
  if (!user && request.nextUrl.pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (user && request.nextUrl.pathname === "/login") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Si hay usuario, procedemos a verificar roles
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    const userRole = profile?.role;
    const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");
    const isAuthRoute = request.nextUrl.pathname === "/login";

    // Si un usuario que NO es 'superadmin' intenta acceder a una ruta de admin, redirigir
    if (isAdminRoute && userRole !== "superadmin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // Si un usuario autenticado intenta ir a /login, redirigir a su dashboard correspondiente
    if (isAuthRoute) {
      const redirectPath = userRole === "superadmin" ? "/admin" : "/dashboard";
      return NextResponse.redirect(new URL(redirectPath, request.url));
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Coincide con todas las rutas de solicitud excepto las que comienzan con:
     * - api (rutas API)
     * - _next/static (archivos estáticos)
     * - _next/image (archivos de optimización de imágenes)
     * - favicon.ico (archivo de favicon)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
