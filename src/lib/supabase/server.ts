import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { Database } from '@/types'

/**
 * Creates a Supabase client scoped to the current server request.
 * Uses @supabase/ssr so cookies are correctly read on the server.
 *
 * ONLY call this inside:
 *  - Server Components (async components without "use client")
 *  - Route Handlers (app/api/*)
 *  - Server Actions
 *
 * Never import this in a Client Component.
 */
export function createSupabaseServerClient() {
  const cookieStore = cookies()

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet: { name: string; value: string; options: any }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // setAll called from a Server Component — safe to ignore.
            // Middleware is responsible for refreshing sessions.
          }
        },
      },
    }
  )
}
