import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/types'

/**
 * Creates a Supabase client for use in the browser (Client Components).
 * This is a singleton pattern — safe to call multiple times.
 *
 * ONLY use this in components marked with "use client".
 * For server-side data fetching, use createSupabaseServerClient() instead.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
