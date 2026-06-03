"use client";

import {
  Home,
  BookOpen,
  BarChart3,
} from "lucide-react";

import { motion } from "framer-motion";
import { useState } from "react";

const items = [
  { icon: Home, label: "Home" },
  { icon: BookOpen, label: "Courses" },
  { icon: BarChart3, label: "Analytics" },
];

export default function Sidebar() {
  const [active, setActive] = useState("Home");

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 border-r border-slate-800 bg-slate-900 flex flex-col items-center py-6 gap-6">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.label}
            onClick={() => setActive(item.label)}
            className="relative p-3"
          >
            {active === item.label && (
              <motion.div
                layoutId="active"
                className="absolute inset-0 rounded-xl bg-blue-600"
              />
            )}

            <Icon
              className="relative z-10"
              size={22}
            />
          </button>
        );
      })}
    </aside>
  );
}