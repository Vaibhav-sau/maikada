"use client";

import Link from "next/link";
import {
  PenSquare,
  BookOpen,
  Eye,
  FileText
} from "lucide-react";

import StatCard from "./StatCard";

interface DashboardProps {

  totalBlogs: number;

  published: number;

  drafts: number;

  totalViews: number;

}

export default function DashboardHome({

  totalBlogs,

  published,

  drafts,

  totalViews

}: DashboardProps) {

  return (

    <div className="space-y-10">

      {/* Heading */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-black">

            Dashboard

          </h1>

          <p className="mt-2 text-slate-500">

            Welcome back. Here's what's happening.

          </p>

        </div>

        <Link

          href="/dashboard/create"

          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105"

        >

          <PenSquare className="h-5 w-5"/>

          New Story

        </Link>

      </div>

      {/* Stats */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard

          title="Total Blogs"

          value={totalBlogs}

        />

        <StatCard

          title="Published"

          value={published}

        />

        <StatCard

          title="Drafts"

          value={drafts}

        />

        <StatCard

          title="Views"

          value={totalViews}

        />

      </div>

      {/* Quick Actions */}

      <div className="grid gap-6 md:grid-cols-3">

        <Link

          href="/dashboard/blogs"

          className="rounded-3xl border bg-white p-8 shadow transition hover:-translate-y-1 hover:shadow-xl"

        >

          <BookOpen className="mb-5 h-8 w-8 text-violet-600"/>

          <h2 className="text-xl font-bold">

            My Blogs

          </h2>

          <p className="mt-3 text-slate-500">

            Manage all published and draft stories.

          </p>

        </Link>

        <Link

          href="/dashboard/create"

          className="rounded-3xl border bg-white p-8 shadow transition hover:-translate-y-1 hover:shadow-xl"

        >

          <PenSquare className="mb-5 h-8 w-8 text-violet-600"/>

          <h2 className="text-xl font-bold">

            Create Story

          </h2>

          <p className="mt-3 text-slate-500">

            Write and publish a new article.

          </p>

        </Link>

        <Link

          href="/dashboard/blogs"

          className="rounded-3xl border bg-white p-8 shadow transition hover:-translate-y-1 hover:shadow-xl"

        >

          <Eye className="mb-5 h-8 w-8 text-violet-600"/>

          <h2 className="text-xl font-bold">

            Analytics

          </h2>

          <p className="mt-3 text-slate-500">

            Track views and engagement.

          </p>

        </Link>

      </div>

      {/* Empty State */}

      {

        totalBlogs===0 &&

        <div className="rounded-3xl border border-dashed bg-slate-50 py-24 text-center">

          <FileText className="mx-auto mb-6 h-16 w-16 text-slate-400"/>

          <h2 className="text-2xl font-bold">

            No stories yet

          </h2>

          <p className="mt-3 text-slate-500">

            Your first story is just one click away.

          </p>

          <Link

            href="/dashboard/create"

            className="mt-8 inline-flex rounded-xl bg-black px-6 py-3 text-white"

          >

            Write your first story

          </Link>

        </div>

      }

    </div>

  );

}