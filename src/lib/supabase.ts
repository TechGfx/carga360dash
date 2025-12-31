import { createBrowserClient } from "@supabase/ssr";

// Supabase configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Fail-fast check for environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.",
  );
}

// Client-side Supabase client (Singleton pattern for browser)
// createBrowserClient from @supabase/ssr automatically handles cookies correctly
export const createClient = () => {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
};

// NOTE: For Server Components, we cannot use a single file because
// it requires importing 'next/headers' which fails in client components.
// See src/lib/supabase-server.ts for the Server Component implementation.
