import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ActivityEntry } from '@/types'

/**
 * Merges Tailwind classes safely, resolving conflicts intelligently.
 * Use this everywhere instead of plain string concatenation.
 *
 * @example cn('px-4 py-2', isActive && 'bg-accent-primary', className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Generates mock activity data for the contribution graph.
 * Produces 12 weeks (84 days) of randomized activity counts.
 */
export function generateMockActivity(): ActivityEntry[] {
  const entries: ActivityEntry[] = []
  const today = new Date()

  for (let i = 83; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)

    // Weighted random — more likely to have low or zero activity
    const rand = Math.random()
    const count =
      rand < 0.3 ? 0 :
      rand < 0.55 ? 1 :
      rand < 0.75 ? 2 :
      rand < 0.9 ? 3 : 4

    entries.push({
      date: date.toISOString().split('T')[0],
      count,
    })
  }

  return entries
}

/**
 * Formats a number of minutes into a human-readable string.
 * @example formatMinutes(3480) → "58h 0m"
 */
export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours === 0) return `${mins}m`
  if (mins === 0) return `${hours}h`
  return `${hours}h ${mins}m`
}

/**
 * Maps a progress integer (0–100) to a semantic color class.
 */
export function progressToColor(progress: number): string {
  if (progress >= 80) return 'from-success to-emerald-400'
  if (progress >= 50) return 'from-accent-primary to-accent-secondary'
  if (progress >= 25) return 'from-warning to-amber-400'
  return 'from-text-muted to-border-strong'
}
