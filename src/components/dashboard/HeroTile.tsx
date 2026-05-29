'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Flame, Clock, BookMarked } from 'lucide-react'
import type { StudentProfile } from '@/types'
import { bentoTileVariants, cardHoverVariants, springStandard } from '@/lib/animations'
import { formatMinutes } from '@/lib/utils'

interface HeroTileProps {
  student: StudentProfile
}

/**
 * CLIENT COMPONENT — Hero greeting tile with Framer Motion animations.
 *
 * Receives pre-fetched StudentProfile from HeroSection (Server Component).
 * Owns: entrance animation, hover spring, streak counter display.
 */
export function HeroTile({ student }: HeroTileProps) {
  const [greeting, setGreeting] = useState('Welcome back')

  useEffect(() => {
    const greetingHour = new Date().getHours()
    const currentGreeting =
      greetingHour < 12 ? 'Good morning' :
      greetingHour < 17 ? 'Good afternoon' :
      'Good evening'
    setGreeting(currentGreeting)
  }, [])

  return (
    <motion.article
      className="bento-tile grain-overlay col-span-2 p-6 min-h-[180px] cursor-default"
      variants={bentoTileVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
    >
      {/* Glow overlay — fades in on hover via CSS, no JS layout change */}
      <div className="bento-tile-glow" aria-hidden="true" />

      {/* Ambient gradient blob — purely decorative, GPU-composited */}
      <div
        className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #4f8ef7 0%, transparent 70%)',
          filter: 'blur(24px)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-text-secondary tracking-widest uppercase mb-1">
            {greeting}
          </p>
          <h1 className="text-3xl font-display font-bold text-text-primary leading-tight">
            Welcome back,{' '}
            <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
              {student.name}
            </span>
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Ready to continue your learning journey?
          </p>
        </div>

        {/* Streak badge */}
        <motion.div
          className="flex flex-col items-center justify-center w-16 h-16 rounded-2xl bg-bg-elevated border border-border-subtle shrink-0"
          whileHover={{ scale: 1.08 }}
          transition={springStandard}
          title={`${student.streak} day streak`}
        >
          <Flame size={18} className="text-warning mb-0.5" aria-hidden="true" />
          <span className="text-lg font-display font-bold text-text-primary leading-none">
            {student.streak}
          </span>
          <span className="text-[9px] text-text-muted uppercase tracking-wider">days</span>
        </motion.div>
      </div>

      {/* Stats row */}
      <div className="relative z-10 flex items-center gap-4 mt-5">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-elevated border border-border-subtle">
          <Flame size={14} className="text-warning" aria-hidden="true" />
          <span className="text-xs font-medium text-text-secondary">
            <span className="text-text-primary font-semibold">{student.streak}</span> day streak
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-elevated border border-border-subtle">
          <Clock size={14} className="text-accent-primary" aria-hidden="true" />
          <span className="text-xs font-medium text-text-secondary">
            <span className="text-text-primary font-semibold">{formatMinutes(student.totalMinutes)}</span> learned
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-elevated border border-border-subtle">
          <BookMarked size={14} className="text-accent-secondary" aria-hidden="true" />
          <span className="text-xs font-medium text-text-secondary">
            <span className="text-text-primary font-semibold">4</span> active courses
          </span>
        </div>
      </div>
    </motion.article>
  )
}
