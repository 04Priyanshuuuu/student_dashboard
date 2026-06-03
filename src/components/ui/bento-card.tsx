"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BentoCardProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function BentoCard({
  title,
  description,
  icon,
  children,
  className = "",
  onClick,
}: BentoCardProps) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
        scale: 1.02,
        y: -2,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      onClick={onClick}
      className={`
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-800
        bg-slate-900/80
        backdrop-blur-xl
        p-6
        ${className}
      `}
    >
      {/* Mesh Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Glow Border */}
      <div className="absolute inset-0 rounded-3xl ring-1 ring-transparent transition-all duration-300 group-hover:ring-blue-500/30" />

      <div className="relative z-10">
        {icon && (
          <div className="mb-4 text-3xl">
            {icon}
          </div>
        )}

        <header>
          <h3 className="text-lg font-bold text-white">
            {title}
          </h3>

          {description && (
            <p className="mt-2 text-sm text-slate-400">
              {description}
            </p>
          )}
        </header>

        {children && (
          <section className="mt-4">
            {children}
          </section>
        )}
      </div>
    </motion.article>
  );
}