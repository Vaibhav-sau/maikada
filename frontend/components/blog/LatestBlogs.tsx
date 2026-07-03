"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import BlogCard from "./BlogCard";

interface Props {
  blogs: any[];
}

export default function LatestBlogs({ blogs }: Props) {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-amber-400/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-violet-600">
              Explore
            </p>

            <h2 className="text-5xl font-black leading-tight md:text-6xl">
              Latest Articles
            </h2>

            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Discover essays, poems, stories and thoughtful ideas from the
              writers of Maikada.
            </p>

          </div>

          <Link
            href="/blogs"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 hover:text-violet-600 hover:shadow-lg"
          >
            View All
            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Blog Grid */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.12 }}
          className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
                duration: 0.45,
              }}
            >
              <BlogCard blog={blog} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}