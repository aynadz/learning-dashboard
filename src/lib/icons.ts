import {
  BookOpen,
  Code2,
  Database,
  Layers,
  Cpu,
  Globe,
  Palette,
  Terminal,
  GitBranch,
  Zap,
  Shield,
  BarChart,
  Braces,
  Boxes,
  FlaskConical,
  Network,
  LucideIcon,
} from 'lucide-react'

/**
 * Registry mapping icon_name strings (stored in Supabase) to Lucide components.
 *
 * When adding a new course icon:
 * 1. Import the Lucide icon above
 * 2. Add an entry below using the exact string you'll store in the DB
 *
 * This avoids dynamic imports and keeps the bundle tree-shakeable.
 */
export const iconRegistry: Record<string, LucideIcon> = {
  // Learning / Courses
  BookOpen,
  Code2,
  Database,
  Layers,
  Cpu,
  Globe,
  Palette,
  Terminal,
  GitBranch,
  Zap,
  Shield,
  BarChart,
  Braces,
  Boxes,
  FlaskConical,
  Network,
}

/**
 * Safely resolves an icon_name string to a Lucide component.
 * Falls back to BookOpen if the name isn't registered — never throws.
 *
 * @example
 * const Icon = getIcon('Code2')
 * return <Icon className="w-5 h-5" />
 */
export function getIcon(iconName: string): LucideIcon {
  return iconRegistry[iconName] ?? BookOpen
}
