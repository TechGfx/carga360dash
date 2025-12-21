import { createBrowserClient } from '@supabase/ssr'

// Supabase configuration
const supabaseUrl = 'https://vcookbbebnfalcenwkdk.supabase.co';
// Using the provided Publishable Key (functions as the Anon Key)
const supabaseAnonKey = 'sb_publishable_PXvwOuyRxUcTvdLEeQFzbA_Yt8c12b5';

// Client-side Supabase client (Singleton pattern for browser)
// createBrowserClient from @supabase/ssr automatically handles cookies correctly
// Let it handle cookies automatically - it knows how to set them correctly for SSR
export const createClient = () => {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

// NOTE: For Server Components, we cannot use a single file because
// it requires importing 'next/headers' which fails in client components.
// See src/lib/supabase-server.ts for the Server Component implementation.