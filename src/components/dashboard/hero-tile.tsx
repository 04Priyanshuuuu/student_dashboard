"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      whileHover={{
        scale: 1.01,
      }}
      className="relative overflow-hidden lg:col-span-12 rounded-3xl border border-slate-800 bg-slate-900 p-8"
    >
      {/* Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10" />

      {/* Glow Orb */}
      <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <header>
          <h1 className="text-4xl md:text-5xl font-bold">
            Welcome Back Priyanshu 👋
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            Continue your learning journey and stay consistent.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium">
              🔥 7 Day Streak
            </span>

            <span className="rounded-full bg-slate-800 px-4 py-2 text-sm font-medium">
              📚 4 Active Courses
            </span>

            <span className="rounded-full bg-slate-800 px-4 py-2 text-sm font-medium">
              ⚡ Learning Dashboard
            </span>
          </div>
        </header>

        <section
          aria-label="Learning Statistics"
          className="grid grid-cols-2 gap-4"
        >
          <Stat title="Hours" value="12h" />
          <Stat title="Progress" value="64%" />
          <Stat title="Courses" value="4" />
          <Stat title="Score" value="87%" />
        </section>
      </div>
    </motion.section>
  );
}

function Stat({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <motion.article
      whileHover={{
        scale: 1.03,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4 min-w-[110px]"
    >
      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <h3 className="text-2xl font-bold mt-1">
        {value}
      </h3>
    </motion.article>
  );
}