'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProgressBarProps {
  progress: number
  className?: string
}

/**
 * CLIENT COMPONENT — Performance-optimized progress bar.
 *
 * Strictly avoids animating layout width (which causes layout shifts/repaints).
 * Instead, uses CSS transform: scaleX combined with origin-left.
 * Animates smoothly via spring physics.
 */
export function ProgressBar({ progress, className }: ProgressBarProps) {
  return (
    <div className="h-1.5 w-full rounded-full bg-bg-overlay overflow-hidden">
      <motion.div
        className={cn('h-full rounded-full origin-left', className)}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: progress / 100 }}
        transition={{
          type: 'spring',
          stiffness: 80,
          damping: 18,
          delay: 0.2,
        }}
        aria-hidden="true"
      />
    </div>
  )
}
