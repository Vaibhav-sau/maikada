"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Clock3,
  Eye,
  CalendarDays,
} from "lucide-react";

interface BlogCardProps {
  blog: {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    coverImage?: string;
    readingTime: number;
    views: number;
    createdAt: string;

    author: {
      name: string;
      username: string;
    };

    category: {
      name: string;
    };
  };
}

export default function BlogCard({
  blog,
}: BlogCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all hover:border-violet-200 hover:shadow-2xl"
    >
      <Link href={`/blogs/${blog.slug}`}>

        {/* Cover Image */}

        <div className="relative h-64 overflow-hidden">

          <Image
            src={
              blog.coverImage ||
              "https://placehold.co/600x400/png?text=Maikada"
            }
            alt={blog.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-110"
          />

        </div>

        <div className="space-y-5 p-6">

          {/* Category */}

          <span className="inline-block rounded-full bg-violet-100 px-4 py-1 text-xs font-semibold tracking-wide text-violet-700">

            {blog.category.name}

          </span>

          {/* Title */}

          <h2 className="line-clamp-2 text-2xl font-bold leading-tight transition-colors duration-300 group-hover:text-violet-700">

            {blog.title}

          </h2>

          {/* Excerpt */}

          <p className="line-clamp-3 leading-7 text-slate-600">

            {blog.excerpt}

          </p>

          {/* Meta */}

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">

            <div className="flex items-center gap-2">

              <CalendarDays size={16} />

              {new Date(blog.createdAt).toLocaleDateString()}

            </div>

            <div className="flex items-center gap-2">

              <Clock3 size={16} />

              {blog.readingTime} min read

            </div>

            <div className="flex items-center gap-2">

              <Eye size={16} />

              {blog.views}

            </div>

          </div>

          {/* Footer */}

          <div className="flex items-center justify-between border-t border-slate-100 pt-5">

            <div>

              <p className="font-semibold text-slate-800">

                {blog.author.name}

              </p>

              <p className="text-sm text-slate-500">

                @{blog.author.username}

              </p>

            </div>

            <div className="flex items-center gap-2 font-semibold text-violet-700 transition-all duration-300 group-hover:gap-4">

              Read

              <ArrowRight size={18} />

            </div>

          </div>

        </div>

      </Link>
    </motion.article>
  );
}