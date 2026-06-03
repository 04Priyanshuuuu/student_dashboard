# 🚀 Student Dashboard

A modern student learning dashboard built using **Next.js**, **Supabase**, **Tailwind CSS**, and **Framer Motion**.

## Live Demo

https://student-dashboard-sigma-six.vercel.app/

---

## About the Project

This project was created as part of a Frontend Intern Challenge focused on building a futuristic learning dashboard with smooth animations, server-side data fetching, and a responsive Bento Grid layout.

The dashboard fetches course data from Supabase and displays it through animated course cards along with learning activity insights and progress tracking.

---

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Supabase
- Lucide React Icons

---

## Features Implemented

### Dynamic Course Data

Course information is fetched directly from Supabase instead of being hardcoded.

Each course card includes:

- Dynamic icon rendering
- Course title
- Animated progress bar
- Hover interactions
- Responsive layout

### Hero Section

The dashboard includes:

- Welcome message
- Learning streak badge
- Active courses indicator
- Quick stats panel

### Activity Tile

A GitHub-style contribution grid representing learning consistency and activity.

### Animations

Implemented using Framer Motion:

- Staggered card entrance animations
- Smooth hover effects
- Animated progress bars
- Sidebar micro-interactions
- Scale and opacity based transitions to avoid layout shifts

### Responsive Design

#### Desktop
- Full Bento Grid layout
- Sidebar visible

#### Tablet
- Adaptive grid layout
- Compact navigation

#### Mobile
- Stacked card layout
- Mobile-friendly spacing

---

## Supabase Integration

### Database Schema

Table: `courses`

| Field | Type |
|---------|---------|
| id | uuid |
| title | text |
| progress | integer |
| icon_name | text |
| created_at | timestamp |

Sample data includes:

- Advanced React Patterns
- System Design Fundamentals
- Database Engineering
- Next.js Mastery

---

## Project Structure

```bash
src
│
├── app
│   ├── page.tsx
│   ├── loading.tsx
│   └── error.tsx
│
├── components
│   ├── dashboard
│   │   ├── hero-tile.tsx
│   │   ├── course-card.tsx
│   │   ├── course-grid.tsx
│   │   └── activity-tile.tsx
│   │
│   ├── layout
│   │   └── sidebar.tsx
│   │
│   └── ui
│       ├── bento-card.tsx
│       └── skeleton-card.tsx
│
└── lib
    └── supabase.ts
```

---

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

An `.env.example` file is included for reference.

---

## Running Locally

```bash
git clone <repository-url>

cd student-dashboard

npm install

npm run dev
```

Open:

```text
http://localhost:3000
```

---

## What I Learned

While building this project, I got hands-on experience with:

- Next.js App Router
- React Server Components
- Supabase integration
- Framer Motion animations
- Responsive Bento Grid layouts
- Production deployment on Vercel
- Managing environment variables securely

---

## Future Improvements

- Supabase Authentication
- Real-time updates using Supabase Realtime
- Course detail pages
- Learning analytics dashboard
- User profiles
- Notifications system

---

## Author

**Priyanshu Singh**

GitHub: https://github.com/04Priyanshuuuu

LinkedIn: https://www.linkedin.com/in/04priyanshuuuu/
