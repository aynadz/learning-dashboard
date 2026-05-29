'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import type { NavItem } from '@/types'
import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { springSnappy } from '@/lib/animations'
import { cn } from '@/lib/utils'

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon_name: 'LayoutDashboard', href: '#', isActive: true },
  { id: 'courses',   label: 'Courses',   icon_name: 'BookOpen',         href: '#' },
  { id: 'analytics', label: 'Analytics', icon_name: 'BarChart',         href: '#' },
  { id: 'settings',  label: 'Settings',  icon_name: 'Settings',         href: '#' },
]

/**
 * CLIENT COMPONENT — Responsive Sidebar & Navigation.
 *
 * Implements:
 * - Desktop: Full sidebar (width w-[240px])
 * - Tablet: Icon-only sidebar (width w-16)
 * - Mobile: Bottom navigation bar
 * - Strictly avoids animating width to prevent repaints
 * - Type-safe active states with Framer Motion layoutId="nav-highlight"
 */
export function Sidebar() {
  const [activeId, setActiveId] = useState('dashboard')

  return (
    <>
      {/* ─── SIDEBAR (Desktop & Tablet) ─── */}
      <nav
        className={cn(
          'hidden md:flex flex-col h-full bg-bg-surface border-r border-border-subtle shrink-0',
          'w-16 lg:w-[240px]' // w-16 on tablet (md), w-[240px] on desktop (lg)
        )}
        aria-label="Main navigation"
      >
        {/* Brand/Logo Area */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-border-subtle justify-center lg:justify-start">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-primary/15 border border-accent-glow shrink-0">
            <GraduationCap size={16} className="text-accent-primary" aria-hidden="true" />
          </div>
          <span className="hidden lg:inline-block text-sm font-display font-bold text-text-primary whitespace-nowrap overflow-hidden">
            LearnFlow
          </span>
        </div>

        {/* Navigation List */}
        <ul className="flex flex-col gap-1.5 p-2 flex-1 list-none" role="list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id

            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'relative flex items-center w-full px-3 py-2.5 rounded-xl text-sm transition-colors duration-150',
                    'justify-center lg:justify-start gap-3',
                    isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                  title={item.label}
                >
                  {/* Active background highlight (requires layoutId for layout transitions) */}
                  {isActive && (
                    <motion.div
                      layoutId="nav-highlight"
                      className="absolute inset-0 rounded-xl bg-bg-elevated border border-border-subtle"
                      transition={springSnappy}
                      aria-hidden="true"
                    />
                  )}

                  {/* Icon */}
                  <span className="relative z-10 shrink-0">
                    <DynamicIcon name={item.icon_name} size={16} />
                  </span>

                  {/* Label (Visible on Desktop only) */}
                  <span className="hidden lg:inline-block relative z-10 whitespace-nowrap overflow-hidden font-medium">
                    {item.label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* ─── BOTTOM NAVIGATION (Mobile only) ─── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-bg-surface/95 backdrop-blur-md border-t border-border-subtle z-50 flex items-center justify-around px-4 pb-safe"
        aria-label="Mobile navigation"
      >
        <ul className="flex items-center justify-around w-full max-w-md h-full list-none" role="list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id

            return (
              <li key={item.id} className="flex-1">
                <button
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'relative flex flex-col items-center justify-center w-full h-full py-1 text-[10px] font-medium transition-colors duration-150',
                    isActive ? 'text-accent-primary' : 'text-text-secondary hover:text-text-primary'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {/* Indicator Line for active item */}
                  {isActive && (
                    <motion.div
                      layoutId="mobile-nav-highlight"
                      className="absolute top-0 w-8 h-0.5 bg-accent-primary rounded-full"
                      transition={springSnappy}
                      aria-hidden="true"
                    />
                  )}

                  <span className="mb-0.5">
                    <DynamicIcon name={item.icon_name} size={18} />
                  </span>
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
