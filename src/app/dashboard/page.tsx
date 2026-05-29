import { Suspense } from 'react'
export const dynamic = 'force-dynamic'

import { Sidebar } from '@/components/layout/Sidebar'
import { BentoGrid } from '@/components/layout/BentoGrid'
import { HeroSection } from '@/components/dashboard/HeroSection'
import { CoursesSection } from '@/components/server/courses-section'
import { ActivityTile } from '@/components/dashboard/ActivityTile'
import {
  HeroTileSkeleton,
  CourseCardSkeleton,
} from '@/components/ui/Skeletons'

/**
 * DASHBOARD PAGE — Server Component.
 *
 * Implements the server-client split:
 * - Server fetches data (HeroSection, CoursesSection)
 * - Client handles interactive widgets (Sidebar, ActivityTile, CourseCard)
 * - Suspense boundaries enable progressive streaming rendering
 */
export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-bg-base">
      {/* Sidebar — Client Component, renders immediately */}
      <Sidebar />

      {/* Main content area */}
      <main className="flex-1 overflow-y-auto p-6 pb-24 md:pb-6" aria-label="Dashboard content">
        <BentoGrid>
          {/* Hero tile — fetches student profile */}
          <Suspense fallback={<HeroTileSkeleton />}>
            <HeroSection />
          </Suspense>

          {/* Courses — fetches from Supabase, streams in independently */}
          <Suspense
            fallback={
              <>
                <CourseCardSkeleton />
                <CourseCardSkeleton />
                <CourseCardSkeleton />
                <CourseCardSkeleton />
              </>
            }
          >
            <CoursesSection />
          </Suspense>

          {/* Activity tile — client-only mock data, no Suspense needed */}
          <ActivityTile />
        </BentoGrid>
      </main>
    </div>
  )
}
