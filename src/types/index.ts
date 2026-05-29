// ─── Supabase Database Types ──────────────────────────────────────────────────

/**
 * Mirrors the `courses` table schema in Supabase exactly.
 * Used for all server-side data fetching and type-safe component props.
 */
export interface Course {
  id: string               // uuid primary key
  title: string            // e.g. "Advanced React Patterns"
  progress: number         // integer 0–100
  icon_name: string        // Lucide icon name string, e.g. "BookOpen"
  created_at: string       // ISO timestamp string from Postgres
}

/**
 * Supabase DB schema shape (used with createClient generics).
 */
export interface Database {
  public: {
    Tables: {
      courses: {
        Row: Course
        Insert: Omit<Course, 'id' | 'created_at'>
        Update: Partial<Omit<Course, 'id' | 'created_at'>>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}

// ─── Dashboard / UI Types ─────────────────────────────────────────────────────

/**
 * Student profile data — will be extended to pull from Supabase auth in the future.
 * For now, statically typed for the Hero tile.
 */
export interface StudentProfile {
  name: string
  avatarUrl?: string
  streak: number           // consecutive days of activity
  totalMinutes: number     // total learning time
}

/**
 * Data shape passed to the main dashboard page from the server.
 */
export interface DashboardData {
  courses: Course[]
  student: StudentProfile
}

/**
 * Activity entry for the contribution graph / activity tile.
 */
export interface ActivityEntry {
  date: string             // YYYY-MM-DD
  count: number            // number of activities that day (0–4 intensity buckets)
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

export interface NavItem {
  id: string
  label: string
  icon_name: string
  href: string
  isActive?: boolean
}

// ─── API Response Types ───────────────────────────────────────────────────────

/**
 * Generic wrapper for server action / data fetch results.
 * Enables consistent error handling across all data fetching.
 */
export type FetchResult<T> =
  | { data: T; error: null }
  | { data: null; error: string }
