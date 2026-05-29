'use client'

import { useEffect } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { ErrorState } from '@/components/ui/ErrorState'

interface DashboardErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

/**
 * Route-level error boundary for the /dashboard segment.
 * Preserves the shell UI (Sidebar) and renders a user-friendly error with retry.
 */
export default function DashboardError({ error, reset }: DashboardErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('[DashboardError] Captured:', error)
  }, [error])

  return (
    <div className="flex h-screen overflow-hidden bg-bg-base">
      {/* Sidebar is preserved so the user is never stuck on an empty screen */}
      <Sidebar />

      {/* Main content area */}
      <main className="flex-1 overflow-y-auto p-6 pb-24 md:pb-6 flex items-center justify-center">
        <div className="bento-tile max-w-md w-full p-8 bg-bg-surface border border-border-subtle rounded-3xl grain-overlay">
          <ErrorState
            title="Something went wrong"
            message={error.message || 'We encountered an error loading your dashboard. Please try again.'}
            showRetry={false}
          />
          <div className="flex justify-center mt-4">
            <button
              onClick={() => reset()}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-accent-primary hover:bg-accent-secondary text-bg-base transition-colors duration-150"
            >
              Reset Dashboard
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
