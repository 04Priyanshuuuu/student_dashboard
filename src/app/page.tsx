import Sidebar from "@/components/layout/sidebar";
import HeroTile from "@/components/dashboard/hero-tile";
import CourseGrid from "@/components/dashboard/course-grid";
import ActivityTile from "@/components/dashboard/activity-tile";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

export default async function HomePage() {
  const { data, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    throw new Error(
      "Failed to load course data"
    );
  }

  const courses =
    (data as Course[]) || [];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="p-6 md:ml-20 pb-24 md:pb-6">
        <section className="grid gap-4 lg:grid-cols-12">
          
          <HeroTile />

          <section className="lg:col-span-8">
            <CourseGrid courses={courses} />
          </section>

          <aside className="lg:col-span-4">
            <ActivityTile />
          </aside>

        </section>
      </main>
    </div>
  );
}