"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock3, Eye } from "lucide-react";

interface FeaturedBlogProps {
  blog: {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    coverImage?: string;
    readingTime: number;
    views: number;
    author: {
      name: string;
    };
    category: {
      name: string;
    };
  };
}

export default function FeaturedBlog({
  blog,
}: FeaturedBlogProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="mb-12 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-400">
          Editor's Pick
        </p>

        <h2 className="text-5xl font-black text-white">
          Featured Story
        </h2>
      </div>

      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl"
      >
        <div className="grid lg:grid-cols-2">

          {/* Image */}

          <div className="group relative min-h-[520px] overflow-hidden">

            <Image
              src={
                blog.coverImage ||
                "https://placehold.co/1000x800?text=Maikada"
              }
              alt={blog.title}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <span className="absolute left-6 top-6 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-black">
              {blog.category.name}
            </span>

          </div>

          {/* Content */}

          <div className="flex flex-col justify-center p-12 lg:p-16">

            <h3 className="text-5xl font-black leading-tight text-white">
              {blog.title}
            </h3>

            <p className="mt-8 text-lg leading-8 text-zinc-300">
              {blog.excerpt}
            </p>

            <div className="mt-10 flex flex-wrap gap-8 text-sm text-zinc-400">

              <span>✍ {blog.author.name}</span>

              <span className="flex items-center gap-2">
                <Clock3 size={18} />
                {blog.readingTime} min read
              </span>

              <span className="flex items-center gap-2">
                <Eye size={18} />
                {blog.views} views
              </span>

            </div>

            <Link
              href={`/blogs/${blog.slug}`}
              className="mt-12 inline-flex w-fit items-center gap-3 rounded-full bg-gradient-to-r from-amber-400 to-yellow-600 px-7 py-4 font-semibold text-black transition duration-300 hover:scale-105 hover:gap-5"
            >
              Continue Reading
              <ArrowRight size={20} />
            </Link>

          </div>

        </div>
      </motion.div>

    </section>
  );
}