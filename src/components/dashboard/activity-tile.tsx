"use client";

import { motion } from "framer-motion";

export default function ActivityTile() {
  const blocks = Array.from({ length: 42 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      whileHover={{
        scale: 1.02,
      }}
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-6 h-full"
    >
      {/* Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5" />

      <div className="relative z-10">
        <header className="mb-6">
          <h3 className="font-semibold text-lg">
            Learning Activity
          </h3>

          <p className="text-slate-400 text-sm">
            Last 30 Days
          </p>

          <div className="mt-4 flex items-end gap-2">
            <span className="text-4xl font-bold">
              89%
            </span>

            <span className="text-slate-400 mb-1">
              Consistency Score
            </span>
          </div>
        </header>

        <section
          aria-label="Learning activity graph"
          className="grid grid-cols-7 gap-2"
        >
          {blocks.map((_, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: i * 0.01,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className={`h-7 w-7 rounded-md ${
                i % 5 === 0
                  ? "bg-blue-500"
                  : i % 3 === 0
                  ? "bg-blue-400"
                  : "bg-slate-700"
              }`}
            />
          ))}
        </section>
      </div>
    </motion.article>
  );
}