import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextRequest, NextResponse } from 'next/server'

const supabaseUrl = 'https://vcookbbebnfalcenwkdk.supabase.co';
const supabaseAnonKey = 'sb_publishable_PXvwOuyRxUcTvdLEeQFzbA_Yt8c12b5';

export async function POST(request: NextRequest) {
  // Create response object that will hold cookies
  const response = NextResponse.json({ success: true })

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options?: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set({ name, value, ...options })
            response.cookies.set({ name, value, ...options })
          })
        },
      },
    }
  )

  const { email, password } = await request.json()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  // Update response body with user data
  const successResponse = NextResponse.json({ success: true, user: data.user })
  
  // Copy cookies from the original response
  response.cookies.getAll().forEach((cookie) => {
    successResponse.cookies.set(cookie.name, cookie.value, {
      path: cookie.path || '/',
      httpOnly: cookie.httpOnly,
      secure: cookie.secure,
      sameSite: cookie.sameSite as 'lax' | 'strict' | 'none' | undefined,
      maxAge: cookie.maxAge,
      expires: cookie.expires,
    })
  })

  return successResponse
}
