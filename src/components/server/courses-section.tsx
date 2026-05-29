import { getCourses } from '@/services/courses'
import { CourseGrid } from '@/components/client/course-grid'
import { ErrorState } from '@/components/ui/ErrorState'

/**
 * SERVER COMPONENT — Owns course data fetching from Supabase.
 *
 * Runs exclusively on the server.
 * Maps data into client course card components.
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
