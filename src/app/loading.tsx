import { DashboardSkeleton } from '@/components/ui/Skeletons'

/**
 * Next.js route-level loading UI.
 * Shown as an instant fallback when the page segment is loading.
 * This works alongside the Suspense boundaries in page.tsx.
 */
export default function Loading() {
  return (
    <div className="flex h-screen overflow-hidden bg-bg-base">
      {/* Sidebar placeholder */}
      <div className="w-[240px] bg-bg-surface border-r border-border-subtle shrink-0" />

      {/* Dashboard skeleton */}
      <main className="flex-1 overflow-y-auto p-6">
        <DashboardSkeleton />
      </main>
    </div>
  )
}
