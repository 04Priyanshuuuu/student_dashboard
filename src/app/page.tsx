import Sidebar from "@/components/layout/sidebar";
import HeroTile from "@/components/dashboard/hero-tile";
import CourseGrid from "@/components/dashboard/course-grid";
import ActivityTile from "@/components/dashboard/activity-tile";
import { supabase } from "@/lib/supabase";

export default async function HomePage() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    return <div>Failed to load courses</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="lg:ml-20 p-6">
        <div className="grid gap-4 lg:grid-cols-12">
          <HeroTile />

          <div className="lg:col-span-8">
            <CourseGrid courses={courses || []} />
          </div>

          <div className="lg:col-span-4">
            <ActivityTile />
          </div>
        </div>
      </main>
    </div>
  );
}