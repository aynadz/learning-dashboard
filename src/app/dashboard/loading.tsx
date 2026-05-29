import { DashboardSkeleton } from '@/components/ui/Skeletons'

/**
 * Next.js route-level loading UI for the /dashboard route.
 * Shown as an instant fallback when the dashboard segment is loading.
 * Works in tandem with Suspense boundaries inside the dashboard.
 */
export default function DashboardLoading() {
  return (
    <div className="flex h-screen overflow-hidden bg-bg-base">
      {/* Sidebar placeholder matching the main layout */}
      <div className="w-[240px] bg-bg-surface border-r border-border-subtle shrink-0 hidden md:block" />

      {/* Dashboard content skeleton */}
      <main className="flex-1 overflow-y-auto p-6 pb-24 md:pb-6">
        <DashboardSkeleton />
      </main>
    </div>
  )
}
