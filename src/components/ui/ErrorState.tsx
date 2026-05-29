'use client'

import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  title?: string
  message?: string
  /** If true, shows a retry button that reloads the page */
  showRetry?: boolean
}

/**
 * Displayed when a Supabase fetch fails.
 * Shown inside individual Bento tiles so one failure doesn't break the whole dashboard.
 */
export function ErrorState({
  title = 'Failed to load',
  message = 'Something went wrong fetching your data.',
  showRetry = true,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6 h-full min-h-[120px]">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-danger/10 text-danger">
        <AlertTriangle size={18} aria-hidden="true" />
      </div>
      <div className="text-center space-y-1">
        <p className="text-sm font-medium text-text-primary">{title}</p>
        <p className="text-xs text-text-secondary max-w-[200px]">{message}</p>
      </div>
      {showRetry && (
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-1.5 text-xs text-accent-primary hover:text-accent-secondary transition-colors duration-150 mt-1"
        >
          <RefreshCw size={12} aria-hidden="true" />
          Try again
        </button>
      )}
    </div>
  )
}
