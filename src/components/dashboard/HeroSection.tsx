import { getStudentProfile } from '@/lib/data'
import { HeroTile } from '@/components/dashboard/HeroTile'
import { ErrorState } from '@/components/ui/ErrorState'

/**
 * SERVER COMPONENT — fetches student profile data.
 *
 * Same pattern as CoursesSection:
 *   Server fetches → Client HeroTile animates
 */
export async function HeroSection() {
  const result = await getStudentProfile()

  if (result.error !== null) {
    return (
      <div className="bento-tile col-span-2">
        <ErrorState
          title="Couldn't load profile"
          message={result.error}
        />
      </div>
    )
  }

  return <HeroTile student={result.data} />
}
