"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  title: string;
  value: number | string;
  icon?: ReactNode;
}

export default function StatCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition-all hover:border-violet-200 hover:shadow-2xl"
    >
      {/* Background Glow */}

      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-100 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100" />

      <div className="relative flex items-center justify-between">

        <div>

          <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-black text-slate-900">
            {value}
          </h2>

        </div>

        {icon && (
          <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-4 text-white shadow-lg">
            {icon}
          </div>
        )}

      </div>

      {/* Bottom Accent */}

      <div className="mt-6 h-1 w-0 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
}