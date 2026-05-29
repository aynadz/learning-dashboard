import { Skeleton } from '@/components/ui/Skeleton'

/**
 * Mirrors the exact dimensions of the Hero tile.
 * Prevents layout shift when real data loads.
 */
export function HeroTileSkeleton() {
  return (
    <div className="bento-tile p-6 col-span-2 min-h-[180px]">
      <div className="flex items-start justify-between h-full">
        <div className="space-y-3 flex-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-4 w-48 mt-2" />
        </div>
        <Skeleton className="h-16 w-16 rounded-2xl shrink-0" />
      </div>
      <div className="flex gap-4 mt-6">
        <Skeleton className="h-10 w-28 rounded-xl" />
        <Skeleton className="h-10 w-28 rounded-xl" />
      </div>
    </div>
  )
}

/**
 * Mirrors a single course card tile.
 */
export function CourseCardSkeleton() {
  return (
    <div className="bento-tile p-5 min-h-[160px]">
      <div className="flex items-center gap-3 mb-4">
        <Skeleton className="h-10 w-10 rounded-xl shrink-0" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <div className="mt-auto space-y-2">
        <div className="flex justify-between">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-8" />
        </div>
        <Skeleton className="h-2 w-full rounded-full" />
      </div>
    </div>
  )
}

/**
 * Mirrors the activity/contribution graph tile.
 */
export function ActivityTileSkeleton() {
  return (
    <div className="bento-tile p-5 min-h-[160px]">
      <Skeleton className="h-4 w-32 mb-4" />
      <div className="grid grid-cols-12 gap-1">
        {Array.from({ length: 84 }).map((_, i) => (
          <Skeleton key={i} className="aspect-square rounded-sm" />
        ))}
      </div>
    </div>
  )
}

/**
 * Full dashboard skeleton — all tiles together as a Suspense fallback.
 */
export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      <HeroTileSkeleton />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
      <CourseCardSkeleton />
      <ActivityTileSkeleton />
    </div>
  )
}
