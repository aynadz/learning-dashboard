import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

/**
 * Base skeleton block — inherits shimmer animation from globals.css.
 * Compose these to mirror the exact dimensions of real content.
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn('skeleton', className)}
      role="status"
      aria-label="Loading..."
    />
  )
}
