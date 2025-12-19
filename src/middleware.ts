import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const supabaseUrl = 'https://vcookbbebnfalcenwkdk.supabase.co';
const supabaseAnonKey = 'sb_publishable_PXvwOuyRxUcTvdLEeQFzbA_Yt8c12b5';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  // Refresh session if expired - required for Server Components
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname

  // #region agent log - Note: Middleware runs on server, so we log to console
  console.log('[Middleware]', {
    path,
    hasUser: !!user,
    userId: user?.id,
    authError: authError?.message,
    cookies: Object.keys(request.cookies.getAll().reduce((acc, c) => ({ ...acc, [c.name]: true }), {}))
  });
  // #endregion

  // 1. If user is NOT logged in and tries to access dashboard, redirect to login
  if (!user && path.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // 2. If user IS logged in and tries to access login, allow it (user might want to logout)
  // Don't redirect automatically - let the login page handle showing a message or redirect
  // This allows the login page to be interactive even when logged in
  // The login page component can check auth status and redirect if needed

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}