import { createSupabaseServerClient } from '@/lib/supabase/server'
import type { Course, FetchResult } from '@/types'

/**
 * Fetches all active courses from Supabase, ordered by creation date.
 *
 * Runs exclusively on the server (no "use client").
 * Returns a FetchResult discriminated union to enforce clean error handling.
 */
export async function getCourses(): Promise<FetchResult<Course[]>> {
  console.log('[services/courses] Fetching courses from Supabase...')
  try {
    const supabase = createSupabaseServerClient()

    const { data, error } = await supabase
      .from('courses')
      .select('id, title, progress, icon_name, created_at')
      .order('created_at', { ascending: true })

    if (error) {
      console.error('[services/courses] Supabase database error:', error.message)
      return { data: null, error: error.message }
    }

    console.log(`[services/courses] Successfully fetched ${data?.length ?? 0} courses.`)
    return { data: data ?? [], error: null }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error fetching courses'
    console.error('[services/courses] Unexpected service error:', message)
    return { data: null, error: message }
  }
}
