'use client'

import { motion } from 'framer-motion'
import type { Course } from '@/types'
import { CourseCard } from '@/components/client/course-card'
import { bentoContainerVariants } from '@/lib/animations'

import { BookOpen, Sparkles } from 'lucide-react'

interface CourseGridProps {
  courses: Course[]
}

/**
 * CLIENT COMPONENT — Stagger container for course Bento cards.
 */
export function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <article className="bento-tile grain-overlay p-6 min-h-[160px] flex flex-col items-center justify-center text-center cursor-default">
        <div className="bento-tile-glow" aria-hidden="true" />
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-muted border border-accent-glow shrink-0 mb-3">
          <BookOpen size={18} className="text-accent-primary" />
        </div>
        <h3 className="text-xs font-semibold text-text-primary mb-1">No courses yet</h3>
        <p className="text-[11px] text-text-muted max-w-[150px]">
          Ready to learn? Create a course to track progress.
        </p>
      </article>
    )
  }

  return (
    <motion.div
      className="contents"
      variants={bentoContainerVariants}
      initial="hidden"
      animate="visible"
    >
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </motion.div>
  )
}
