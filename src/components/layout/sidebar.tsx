"use client";

import {
  Home,
  BookOpen,
  BarChart3,
} from "lucide-react";

import { motion } from "framer-motion";
import { useState } from "react";

const items = [
  {
    icon: Home,
    label: "Home",
  },
  {
    icon: BookOpen,
    label: "Courses",
  },
  {
    icon: BarChart3,
    label: "Analytics",
  },
];

export default function Sidebar() {
  const [active, setActive] =
    useState("Home");

  return (
    <>
      {/* Desktop / Tablet Sidebar */}

      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-20 border-r border-slate-800 bg-slate-900 flex-col items-center py-6 gap-6 z-50">
        <nav className="flex flex-col gap-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                onClick={() =>
                  setActive(item.label)
                }
                className="relative p-3"
                aria-label={item.label}
              >
                {active === item.label && (
                  <motion.div
                    layoutId="active-nav"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                    className="absolute inset-0 rounded-xl bg-blue-600"
                  />
                )}

                <Icon
                  size={22}
                  className="relative z-10"
                />
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation */}

      <nav className="fixed bottom-0 left-0 right-0 md:hidden border-t border-slate-800 bg-slate-900 px-4 py-3 flex justify-around z-50">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              onClick={() =>
                setActive(item.label)
              }
              className="relative p-2"
              aria-label={item.label}
            >
              {active === item.label && (
                <motion.div
                  layoutId="active-nav"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  className="absolute inset-0 rounded-xl bg-blue-600"
                />
              )}

              <Icon
                size={22}
                className="relative z-10"
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}