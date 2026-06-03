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
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`relative rounded-xl bg-slate-800/50 border border-slate-700 p-6 backdrop-blur-xl hover:border-slate-600 transition-all cursor-pointer group overflow-hidden ${className}`}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          {icon && <div className="text-3xl">{icon}</div>}
        </div>

        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>

        {description && (
          <p className="text-sm text-slate-400 mb-4">{description}</p>
        )}

        {children}
      </div>
    </motion.div>
  );
}
