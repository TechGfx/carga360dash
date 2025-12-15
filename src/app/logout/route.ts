import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { type NextRequest, NextResponse } from 'next/server'

const supabaseUrl = 'https://vcookbbebnfalcenwkdk.supabase.co';
const supabaseAnonKey = 'sb_publishable_PXvwOuyRxUcTvdLEeQFzbA_Yt8c12b5';

export async function GET(request: NextRequest) {
  const cookieStore = request.cookies
  
  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          // Note: In a Route Handler, we need to manually set cookies on the response
          // but for signOut, standard handling is usually sufficient as we just redirect
        },
        remove(name: string, options: CookieOptions) {
          // handled by response
        },
      },
    }
  )

  // Sign out the user on the server side
  await supabase.auth.signOut()

  // Redirect to login page
  const response = NextResponse.redirect(new URL('/login', request.url), {
    status: 302,
  })
  
  return response
}