"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      className="relative overflow-hidden lg:col-span-12 rounded-3xl border border-slate-800 bg-slate-900 p-8"
    >
      <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:justify-between gap-8">
        <div>
          <h1 className="text-4xl font-bold">
            Welcome Back Priyanshu 👋
          </h1>

          <p className="text-slate-400 mt-2">
            Continue your learning journey
          </p>

          <div className="mt-5 flex gap-3 flex-wrap">
            <span className="rounded-full bg-blue-600 px-4 py-2">
              🔥 7 Day Streak
            </span>

            <span className="rounded-full bg-slate-800 px-4 py-2">
              📚 4 Active Courses
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Stat title="Hours" value="12h" />
          <Stat title="Progress" value="64%" />
          <Stat title="Courses" value="4" />
          <Stat title="Score" value="87%" />
        </div>
      </div>
    </motion.div>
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
    <div className="rounded-2xl bg-slate-800/60 p-4 min-w-[110px]">
      <p className="text-slate-400 text-sm">{title}</p>
      <h3 className="text-xl font-bold">{value}</h3>
    </div>
  );
}