"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layers3,
  Rocket,
  Database,
} from "lucide-react";

const iconMap: any = {
  Code2,
  Layers3,
  Rocket,
  Database,
};

export default function CourseCard({
  course,
}: {
  course: any;
}) {
  const Icon = iconMap[course.icon_name] || Code2;

  return (
    <motion.div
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
      }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-5"
    >
      <div className="flex items-center gap-3">
        <Icon size={24} />
        <h3 className="font-semibold">
          {course.title}
        </h3>
      </div>

      <div className="mt-5">
        <div className="h-3 rounded-full bg-slate-800">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${course.progress}%`,
            }}
            transition={{
              duration: 1,
            }}
            className="h-3 rounded-full bg-blue-500"
          />
        </div>

        <p className="mt-2 text-sm text-slate-400">
          {course.progress}% complete
        </p>
      </div>
    </motion.div>
  );
}