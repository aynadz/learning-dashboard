'use client'

import { motion } from 'framer-motion'
import type { Course } from '@/types'
import { CourseCard } from './CourseCard'
import { bentoContainerVariants } from '@/lib/animations'

interface CourseGridProps {
  courses: Course[]
}

/**
 * CLIENT COMPONENT — wraps all course cards in a stagger container.
 *
 * The motion.div here is the stagger parent; each CourseCard
 * reads `variants` from the nearest ancestor automatically.
 *
 * Empty state is handled gracefully if Supabase returns no rows.
 */
export function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="bento-tile col-span-full p-8 text-center">
        <p className="text-text-secondary text-sm">
          No courses yet.{' '}
          <span className="text-accent-primary">Add your first course</span> to get started.
        </p>
      </div>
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
