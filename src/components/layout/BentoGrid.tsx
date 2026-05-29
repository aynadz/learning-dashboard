import { cn } from '@/lib/utils'

interface BentoGridProps {
  children: React.ReactNode
  className?: string
}

/**
 * Responsive Bento Grid container.
 *
 * Breakpoints:
 * - Mobile  (<768px):  1 column
 * - Tablet  (768-1024px): 2 columns
 * - Desktop (>1024px): 3 columns
 *
 * Children use col-span-* to control their width.
 * This component is a Server Component — no "use client" needed.
 */
export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <section
      className={cn(
        'grid gap-4',
        'grid-cols-1',
        'md:grid-cols-2',
        'lg:grid-cols-3',
        className
      )}
      aria-label="Dashboard tiles"
    >
      {children}
    </section>
  )
}
