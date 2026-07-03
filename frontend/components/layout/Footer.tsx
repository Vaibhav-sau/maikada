"use client";

import Link from "next/link";
import { BookOpen, Mail, ArrowUp } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/10 bg-gradient-to-b from-transparent to-slate-50">

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-14 lg:grid-cols-4">

          {/* Brand */}

          <div>

            <div className="mb-5 flex items-center gap-3">

              <div className="rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 p-2 text-white shadow-lg">
                <BookOpen className="h-5 w-5" />
              </div>

              <h2 className="text-3xl font-black">
                Maikada
              </h2>

            </div>

            <p className="leading-7 text-slate-600">
              A digital home for writers, poets,
              dreamers and storytellers.
              Read beautifully. Write fearlessly.
            </p>

          </div>

          {/* Explore */}

          <div>

            <h3 className="mb-5 text-lg font-bold">
              Explore
            </h3>

            <div className="space-y-3">

              <Link
                href="/"
                className="block text-slate-600 transition hover:text-violet-600"
              >
                Home
              </Link>

              <Link
                href="/blogs"
                className="block text-slate-600 transition hover:text-violet-600"
              >
                Blogs
              </Link>

              <Link
                href="/about"
                className="block text-slate-600 transition hover:text-violet-600"
              >
                About
              </Link>

            </div>

          </div>

          {/* Writers */}

          <div>

            <h3 className="mb-5 text-lg font-bold">
              Writers
            </h3>

            <div className="space-y-3">

              <Link
                href="/login"
                className="block text-slate-600 transition hover:text-violet-600"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="block text-slate-600 transition hover:text-violet-600"
              >
                Register
              </Link>

              <Link
                href="/dashboard"
                className="block text-slate-600 transition hover:text-violet-600"
              >
                Dashboard
              </Link>

            </div>

          </div>

          {/* Connect */}

          <div>

            <h3 className="mb-5 text-lg font-bold">
              Connect
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3 text-slate-600">
                <Mail className="h-4 w-4" />
                literatureclub@email.com
              </div>

              <div className="flex gap-4 pt-3">

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border p-3 text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-50 hover:text-violet-600"
                >
                  <FaGithub className="h-5 w-5" />
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border p-3 text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-50 hover:text-violet-600"
                >
                  <FaLinkedin className="h-5 w-5" />
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border p-3 text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-50 hover:text-violet-600"
                >
                  <FaInstagram className="h-5 w-5" />
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-8 md:flex-row">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Maikada. Crafted with ❤️ for literature lovers.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex items-center gap-2 rounded-full border bg-white px-5 py-2 text-sm font-semibold shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:text-violet-600"
          >
            Back to Top
            <ArrowUp className="h-4 w-4" />
          </button>

        </div>

      </div>

    </footer>
  );
}