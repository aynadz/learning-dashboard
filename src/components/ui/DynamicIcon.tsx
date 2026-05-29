import { getIcon } from '@/lib/icons'
import { cn } from '@/lib/utils'

interface DynamicIconProps {
  name: string
  className?: string
  size?: number
}

/**
 * Renders a Lucide icon by its string name (as stored in the Supabase DB).
 * Falls back to BookOpen if the name isn't in the registry — never crashes.
 *
 * Works in both Server and Client Components since it has no side effects.
 *
 * @example <DynamicIcon name="Code2" className="w-5 h-5 text-accent-primary" />
 */
export function DynamicIcon({ name, className, size = 20 }: DynamicIconProps) {
  const Icon = getIcon(name)

  return (
    <Icon
      size={size}
      className={cn('shrink-0', className)}
      aria-hidden="true"
    />
  )
}
