import { createSupabaseServerClient } from './supabase/server'
import type { Course, StudentProfile, FetchResult } from '@/types'

/**
 * Fetches all active courses from Supabase, ordered by creation date.
 *
 * Called from a Server Component — never runs in the browser.
 * Returns a discriminated union so callers can handle errors explicitly.
 */
export async function getCourses(): Promise<FetchResult<Course[]>> {
  try {
    const supabase = createSupabaseServerClient()

    const { data, error } = await supabase
      .from('courses')
      .select('id, title, progress, icon_name, created_at')
      .order('created_at', { ascending: true })

    if (error) {
      console.error('[getCourses] Supabase error:', error.message)
      return { data: null, error: error.message }
    }

    return { data: data ?? [], error: null }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error fetching courses'
    console.error('[getCourses] Unexpected error:', message)
    return { data: null, error: message }
  }
}

/**
 * Returns mock student profile data.
 * In a real app this would query a `profiles` table joined with Supabase Auth.
 */
export async function getStudentProfile(): Promise<FetchResult<StudentProfile>> {
  // Simulate a small async delay (mirrors real DB latency in dev)
  await new Promise((resolve) => setTimeout(resolve, 50))

  return {
    data: {
      name: 'Alex',
      streak: 12,
      totalMinutes: 3480,
    },
    error: null,
  }
}
