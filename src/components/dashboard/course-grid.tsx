"use client";

import { motion } from "framer-motion";
import CourseCard from "./course-card";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

interface CourseGridProps {
  courses: Course[];
}

export default function CourseGrid({
  courses,
}: CourseGridProps) {
  if (!courses.length) {
    return (
      <section>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
          <h3 className="text-lg font-semibold">
            No Courses Found
          </h3>

          <p className="text-slate-400 mt-2">
            No active learning courses available.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Active Courses">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.12,
              delayChildren: 0.15,
            },
          },
        }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}
      </motion.div>
    </section>
  );
}