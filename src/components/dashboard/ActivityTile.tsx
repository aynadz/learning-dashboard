'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'
import { generateMockActivity } from '@/lib/utils'
import { bentoTileVariants } from '@/lib/animations'
import { cn } from '@/lib/utils'
import { ActivityTileSkeleton } from '@/components/ui/Skeletons'

// Helper to determine intensity color classes
const intensityClass = (count: number) => {
  switch (count) {
    case 0: return 'bg-bg-overlay'
    case 1: return 'bg-accent-primary/20'
    case 2: return 'bg-accent-primary/40'
    case 3: return 'bg-accent-primary/65'
    case 4: return 'bg-accent-primary'
    default: return 'bg-bg-overlay'
  }
}

/**
 * Optimized grid component to render the squares statically.
 * Memoized to prevent any unnecessary rerenders when parent state changes.
 */
const ActivityGrid = React.memo(({ activities }: { activities: Array<{ date: string; count: number }> }) => {
  return (
    <div
      className="grid gap-1"
      style={{ gridTemplateColumns: 'repeat(12, minmax(0, 1fr))' }}
      role="img"
      aria-label="Learning activity contribution graph"
    >
      {activities.map((entry) => (
        <div
          key={entry.date}
          className={cn(
            'aspect-square rounded-sm transition-transform duration-150 hover:scale-110 hover:z-10 cursor-help',
            intensityClass(entry.count)
          )}
          title={`${entry.date}: ${entry.count} activities`}
        />
      ))}
    </div>
  )
})

ActivityGrid.displayName = 'ActivityGrid'

/**
 * CLIENT COMPONENT — Activity / contribution graph tile.
 *
 * Renders a GitHub-style contribution grid with 84 days of mock data.
 * Optimized to prevent layout shifts, reduce framer motion objects, and memoize renders.
 */
export function ActivityTile() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Memoize activity mock data so it is not regenerated on every render
  const activities = useMemo(() => generateMockActivity(), [])

  const totalActiveDays = useMemo(() => {
    return activities.filter(a => a.count > 0).length
  }, [activities])

  if (!mounted) {
    return <ActivityTileSkeleton />
  }

  return (
    <motion.article
      className="bento-tile grain-overlay p-5 col-span-2"
      variants={bentoTileVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.005 }}
    >
      <div className="bento-tile-glow" aria-hidden="true" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-accent-primary" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-text-primary">Learning Activity</h2>
          </div>
          <span className="text-xs text-text-muted">
            {totalActiveDays} active days this period
          </span>
        </div>

        {/* Contribution grid (statically rendered and memoized) */}
        <ActivityGrid activities={activities} />

        {/* Legend */}
        <div className="flex items-center gap-1.5 mt-3 justify-end">
          <span className="text-xs text-text-muted">Less</span>
          {[0, 1, 2, 3, 4].map(level => (
            <div
              key={level}
              className={cn('w-3 h-3 rounded-sm', intensityClass(level))}
              aria-hidden="true"
            />
          ))}
          <span className="text-xs text-text-muted">More</span>
        </div>
      </div>
    </motion.article>
  )
}

