"use client";

import Link from "next/link";
import { BookOpenText, PenSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}

        <Link
          href="/"
          className="group flex items-center gap-3"
        >
          <div className="rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 p-2 shadow-lg">
            <BookOpenText
              className="h-6 w-6 text-black"
            />
          </div>

          <div>

            <h1 className="bg-gradient-to-r from-white via-amber-100 to-amber-400 bg-clip-text text-2xl font-black tracking-wide text-transparent">
              Maikada
            </h1>

            <p className="-mt-1 text-xs tracking-[0.3em] text-zinc-400 uppercase">
              Literature Club
            </p>

          </div>
        </Link>

        {/* Navigation */}

        <div className="hidden items-center gap-10 text-sm font-medium text-zinc-300 md:flex">

          <Link
            href="/"
            className="transition hover:text-amber-400"
          >
            Home
          </Link>

          <Link
            href="/blogs"
            className="transition hover:text-amber-400"
          >
            Blogs
          </Link>

          <Link
            href="/about"
            className="transition hover:text-amber-400"
          >
            About
          </Link>

        </div>

        {/* Buttons */}

        <div className="flex items-center gap-4">

          <Link
            href="/login"
            className="text-sm font-medium text-zinc-300 transition hover:text-white"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-600 px-5 py-2.5 font-semibold text-black shadow-lg transition duration-300 hover:scale-105 hover:shadow-amber-500/30"
          >
            <PenSquare className="h-4 w-4" />
            Start Writing
          </Link>

        </div>

      </div>
    </motion.header>
  );
}