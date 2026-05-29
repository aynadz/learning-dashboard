'use client'

import { motion } from 'framer-motion'
import type { Course } from '@/types'
import { bentoTileVariants, progressBarVariants, springStandard } from '@/lib/animations'
import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { progressToColor } from '@/lib/utils'

interface CourseCardProps {
  course: Course
}

/**
 * CLIENT COMPONENT — individual course Bento tile.
 *
 * Features:
 * - Entrance animation via parent stagger (variants inherited)
 * - Spring-physics hover scale
 * - Animated progress bar (scaleX 0 → value on mount)
 * - Dynamic Lucide icon from icon_name string
 * - Gradient mesh background per card
 */
export function CourseCard({ course }: CourseCardProps) {
  const gradientClass = progressToColor(course.progress)

  return (
    <motion.article
      className="bento-tile grain-overlay p-5 min-h-[160px] flex flex-col cursor-default"
      variants={bentoTileVariants}
      whileHover={{ scale: 1.015 }}
      transition={springStandard}
    >
      {/* Glow overlay */}
      <div className="bento-tile-glow" aria-hidden="true" />

      {/* Subtle gradient mesh background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 20% 20%, #4f8ef7 0%, transparent 60%),
                       radial-gradient(ellipse at 80% 80%, #7c6af7 0%, transparent 60%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full gap-4">
        {/* Header: icon + title */}
        <div className="flex items-start gap-3">
          <motion.div
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-muted border border-accent-glow shrink-0"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={springStandard}
          >
            <DynamicIcon
              name={course.icon_name}
              size={18}
              className="text-accent-primary"
            />
          </motion.div>

          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-text-primary leading-snug line-clamp-2">
              {course.title}
            </h3>
            <p className="text-xs text-text-muted mt-0.5">In progress</p>
          </div>
        </div>

        {/* Progress bar — sits at bottom of card */}
        <div className="mt-auto space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">Progress</span>
            <span className="text-xs font-semibold text-text-primary tabular-nums">
              {course.progress}%
            </span>
          </div>

          {/* Track */}
          <div className="h-1.5 w-full rounded-full bg-bg-overlay overflow-hidden">
            {/* Fill — animates from scaleX(0) to scaleX(progress/100) */}
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${gradientClass} origin-left`}
              variants={progressBarVariants}
              initial="hidden"
              animate="visible"
              custom={course.progress}
            />
          </div>
        </div>
      </div>
    </motion.article>
  )
}
