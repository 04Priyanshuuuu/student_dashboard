# Student Dashboard - Production Setup

A futuristic dark-mode student learning dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase**.

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                 # Home page
│   ├── loading.tsx              # Loading UI (Suspense fallback)
│   ├── error.tsx                # Error boundary
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles with Tailwind
│
├── components/                   # Reusable React components
│   ├── layout/
│   │   ├── sidebar.tsx          # Navigation sidebar
│   │   └── index.ts             # Barrel export
│   │
│   ├── dashboard/
│   │   ├── hero-tile.tsx        # Hero banner
│   │   ├── course-card.tsx      # Individual course card
│   │   ├── course-grid.tsx      # Course grid layout
│   │   ├── activity-tile.tsx    # Recent activity display
│   │   └── index.ts             # Barrel export
│   │
│   ├── ui/
│   │   ├── bento-card.tsx       # Reusable bento-style card
│   │   ├── skeleton-card.tsx    # Loading skeleton
│   │   └── index.ts             # Barrel export
│   │
│   └── index.ts                 # Main component export
│
├── lib/                          # Utilities and helpers
│   ├── supabase.ts              # Supabase client initialization
│   └── index.ts                 # Barrel export
│
└── types/                        # TypeScript definitions
    ├── course.ts                # Course-related types
    └── index.ts                 # Barrel export
```

## Technology Stack

- **Next.js 15**: Latest App Router with Server Components
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling with dark mode
- **Framer Motion**: Smooth animations and transitions
- **Supabase**: Real-time database and authentication
- **React Server Components**: Server-side rendering for performance

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Features

✨ **Included Components:**

- Animated sidebar navigation
- Hero banner with gradient background
- Course grid with progress tracking
- Activity timeline
- Skeleton loading states
- Bento-style card layouts
- Dark theme with glassmorphism effect

🎨 **Design System:**

- Gradient text utilities
- Smooth animations with Framer Motion
- Responsive grid layouts
- Custom scrollbar styling
- Accessible focus states

⚡ **Performance:**

- Server Components by default
- Suspense boundaries for loading states
- Optimized image rendering
- Path aliases for clean imports (@/)

## Getting Started

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## Component Usage Examples

### Importing Components

```typescript
// Using barrel exports (recommended)
import { Sidebar, CourseGrid, HeroTile } from "@/components";
import { BentoCard, SkeletonCard } from "@/components/ui";

// Direct imports
import { CourseCard } from "@/components/dashboard/course-card";
```

### Creating New Components

1. Create component file in appropriate directory
2. Add named export with 'use client' directive for client components
3. Add component to index.ts for barrel export

Example:

```typescript
'use client';

import { motion } from 'framer-motion';

export function MyComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="..."
    >
      Content
    </motion.div>
  );
}
```

## Supabase Integration

### Using the Supabase Client

```typescript
import { supabase } from "@/lib";

// Client-side queries
const { data, error } = await supabase
  .from("courses")
  .select("*")
  .eq("status", "active");
```

### Server-Side Actions

```typescript
"use server";

import { supabaseAdmin } from "@/lib";

export async function fetchCourses() {
  const { data } = await supabaseAdmin.from("courses").select("*");
  return data;
}
```

## Styling Guidelines

### Tailwind Classes

- **Spacing**: Use consistent spacing scale (p-6, mb-8, gap-4)
- **Colors**: Use slate palette for backgrounds, blue/cyan for accents
- **Dark Mode**: All components use dark theme by default
- **Hover States**: Include hover transitions for interactivity

### Custom CSS Classes

Available in `globals.css`:

- `.glass`: Glassmorphism effect
- `.gradient-text`: Gradient text styling
- `.animate-float`: Float animation
- `.animate-glow`: Glow animation

## Project Conventions

✅ **Best Practices:**

- Use TypeScript for all files
- Prefer Server Components, use 'use client' only when needed
- Use barrel exports for cleaner imports
- Implement Suspense boundaries for async operations
- Keep components focused and reusable
- Follow BEM-like naming for utilities

## Performance Tips

- Use Framer Motion's `initial`, `animate`, and `transition` props efficiently
- Leverage React 19's automatic batch updates
- Use `Suspense` for code splitting
- Optimize images with Next.js Image component
- Implement proper error boundaries

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

### Other Platforms

The project is compatible with any Node.js runtime. Ensure environment variables are set in your deployment platform.

## Type Safety

All components are fully typed with TypeScript. Types are defined in `src/types/` and re-exported from index files.

Example:

```typescript
import type { Course } from "@/types";

const course: Course = {
  id: "1",
  title: "React Fundamentals",
  instructor: "John Doe",
  progress: 75,
  lessons: 12,
};
```

## Contributing

1. Create feature branches for new components
2. Maintain TypeScript strict mode
3. Add proper JSDoc comments
4. Update type definitions as needed
5. Test components with different viewport sizes

## Troubleshooting

### Path Alias Not Working

Ensure `tsconfig.json` has:

```json
"paths": {
  "@/*": ["./src/*"]
}
```

### Supabase Connection Issues

- Verify environment variables are set correctly
- Check Supabase project is active
- Ensure RLS policies allow necessary operations

### Styling Not Applied

- Confirm Tailwind CSS is properly configured in `tailwind.config.ts`
- Check that `globals.css` is imported in layout.tsx
- Verify class names are not in excluded paths

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Supabase Documentation](https://supabase.com/docs)

## License

MIT

---

**Happy Coding! 🚀**
