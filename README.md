# LearnFlow — Futuristic Student Learning Dashboard

LearnFlow is a premium, futuristic student learning dashboard built for a frontend engineering submission. It demonstrates modern web development practices: a clean server-client boundary using Next.js App Router, real-time database integration via Supabase, performance-optimized Framer Motion interactions, and fully responsive, fluid grid layouts.

## Architectural Decisions

### 1. Server/Client Component Split
This application strictly splits rendering work to maximize performance and minimize the JavaScript shipped to the browser.
- **Server Components (Default)**: Fetch data, handle database integration, and compose layouts. Includes `/app/dashboard/page.tsx`, `layout.tsx`, and `/components/server/courses-section.tsx`.
- **Client Components (`"use client"`)**: Manage user interactions and display premium animations. Includes the sidebar, active nav highlights, hover cards, and progress bars.

```
/app/dashboard/page.tsx (Server)
├── Sidebar (Client) ← active highlights, bottom-nav responsive layout
├── <Suspense fallback={<HeroTileSkeleton />}>
│   └── HeroSection (Server) ← fetches student profile
│       └── HeroTile (Client) ← entrance and hover animations
└── <Suspense fallback={<CourseGridSkeleton />}>
    └── CoursesSection (Server) ← fetches from Supabase
        └── CourseGrid (Client) ← manages card stagger transitions
            └── CourseCard[] (Client) ← mounts progress bar & handles hover glows
```

### 2. Streaming Strategy & Suspense
To prevent a slow network fetch from blocking the initial page load:
- The dashboard page layout renders immediately.
- The hero section and courses section are wrapped in independent `<Suspense>` boundaries.
- Skeleton loaders exactly match the final element dimensions to ensure **zero Cumulative Layout Shift (CLS)**.

### 3. Supabase Integration
- Built with a secure database service layer in `src/services/courses.ts` using `@supabase/ssr`.
- Row-Level Security (RLS) is enabled on the `courses` table to allow anonymous public reads using the public/anon API key.

### 4. Animation & Performance Optimization
- **Zero Layout Shifts**: We animates **opacity** and **transforms** (`scale`, `translate`) only. Standard layout properties (`width`, `height`, `margin`, `padding`) are never animated.
- **Progress Bar**: The progress bar uses CSS `scaleX` with `transform-origin left` and spring physics rather than animating CSS `width`, avoiding CPU-intensive page repaints.
- **Activity Graph**: Removed the overhead of 84 individual `motion.div` declarations. Delegate animations to the parent container stagger, rendering static blocks memoized via `React.memo` and `useMemo` for data computation.
- **Responsive Layout**: Designed a CSS-based sidebar transition that behaves as:
  - **Desktop**: Full sidebar (`w-[240px]`).
  - **Tablet**: Collapsed sidebar (`w-16`).
  - **Mobile**: Bottom navigation bar.

### 5. Accessibility
- Full support for `prefers-reduced-motion` media queries that automatically disable transitions and animations for users with motion sensitivities.
- Semantic HTML tags (`nav`, `main`, `article`, `button`, `ul`, `li`) and clear `aria-label` tags for screen readers.

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase Database
Run the SQL queries in `supabase-setup.sql` in your Supabase SQL Editor. This will create and seed the `courses` table.

### 3. Environment Setup
Copy the example environment variables:
```bash
cp .env.example .env.local
```
Fill in the Supabase URL and Anon key in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Vercel Deployment
To deploy this project to Vercel, use the Vercel CLI or deploy via Github integration:

**Live Deployment Link**: [Deploy Link Placeholder](https://your-deployment-ref.vercel.app)

## Screenshots

### Desktop Layout
![Desktop Screenshot Placeholder](https://placehold.co/800x450/09090b/a855f7?text=LearnFlow+Desktop+Layout)

### Mobile & Tablet Layout
![Mobile Screenshot Placeholder](https://placehold.co/400x800/09090b/a855f7?text=LearnFlow+Mobile+Layout)

