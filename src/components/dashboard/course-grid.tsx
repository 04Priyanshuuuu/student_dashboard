"use client";

import CourseCard from "./course-card";
import { motion } from "framer-motion";

export default function CourseGrid({
  courses,
}: {
  courses: any[];
}) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
      className="grid md:grid-cols-2 gap-4"
    >
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </motion.div>
  );
}