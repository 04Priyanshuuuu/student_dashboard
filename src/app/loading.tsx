import { SkeletonCard } from "@/components/ui/skeleton-card";

export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-950 p-6">
      <section className="grid gap-4 lg:grid-cols-12">
        
        {/* Hero Skeleton */}
        <div className="lg:col-span-12">
          <div className="h-48 rounded-3xl border border-slate-800 bg-slate-900 animate-pulse" />
        </div>

        {/* Course Skeletons */}
        <section className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </section>

        {/* Activity Skeleton */}
        <aside className="lg:col-span-4">
          <div className="h-full min-h-[300px] rounded-3xl border border-slate-800 bg-slate-900 animate-pulse" />
        </aside>
      </section>
    </main>
  );
}