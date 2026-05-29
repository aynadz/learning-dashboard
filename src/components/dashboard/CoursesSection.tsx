import { getCourses } from '@/lib/data'
import { CourseGrid } from '@/components/dashboard/CourseGrid'
import { ErrorState } from '@/components/ui/ErrorState'

/**
 * SERVER COMPONENT — fetches course data from Supabase.
 *
 * Architectural role:
 * - Runs exclusively on the server (no "use client" = RSC by default in App Router)
 * - Owns all data fetching for the courses section
 * - Passes typed Course[] down to <CourseGrid> (a Client Component)
 * - Handles error state if the DB is unreachable
 *
 * This is the "thin server shell" pattern:
 *   Server fetches → Client animates
 */
export async function CoursesSection() {
  const result = await getCourses()

  if (result.error !== null) {
    return (
      <div className="bento-tile col-span-full">
        <ErrorState
          title="Couldn't load courses"
          message={result.error}
        />
      </div>
    )
  }

  return <CourseGrid courses={result.data} />
}
