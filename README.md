# Student Learning Dashboard

## Overview

A modern student learning dashboard built using Next.js App Router, Supabase, TypeScript, Tailwind CSS, and Framer Motion.

The dashboard visualizes course progress, learning activity, and student engagement through an interactive Bento-style layout.

## Tech Stack

* Next.js 16 (App Router)
* TypeScript
* Supabase
* Tailwind CSS
* Framer Motion
* Lucide React

## Architecture

### Server Components

* app/page.tsx
* Server-side data fetching from Supabase

### Client Components

* HeroTile
* Sidebar
* CourseCard
* CourseGrid
* ActivityTile

### Data Flow

Supabase Database → Server Component Fetch → Props → Client Components → UI Rendering

## Features

* Dynamic course cards
* Animated progress bars
* Learning activity visualization
* Responsive dashboard layout
* Framer Motion interactions
* Loading states
* Error boundary
* 404 page
* Supabase integration

## Setup

npm install

npm run dev

## Environment Variables

NEXT_PUBLIC_SUPABASE_URL

NEXT_PUBLIC_SUPABASE_ANON_KEY
