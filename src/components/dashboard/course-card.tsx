"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layers3,
  Rocket,
  Database,
  LucideIcon,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Layers3,
  Rocket,
  Database,
};

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({
  course,
}: CourseCardProps) {
  const Icon =
    iconMap[course.icon_name] || Code2;

  return (
    <motion.article
      variants={{
        hidden: {
          opacity: 0,
          y: 20,
        },
        show: {
          opacity: 1,
          y: 0,
        },
      }}
      whileHover={{
        scale: 1.02,
        y: -4,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-5"
    >
      {/* Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Glow */}
      <div className="absolute inset-0 rounded-3xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-blue-500/30" />

      <div className="relative z-10">
        <header className="flex items-center gap-3">
          <div className="rounded-xl bg-slate-800 p-2">
            <Icon size={22} />
          </div>

          <h3 className="font-semibold">
            {course.title}
          </h3>
        </header>

        <section className="mt-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-slate-400">
              Progress
            </span>

            <span className="text-sm font-medium">
              {course.progress}%
            </span>
          </div>

          <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: `${course.progress}%`,
              }}
              transition={{
                duration: 1.2,
                type: "spring",
                stiffness: 120,
              }}
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
            />
          </div>

          <p className="mt-3 text-sm text-slate-400">
            Course progress tracking
          </p>
        </section>
      </div>
    </motion.article>
  );
}