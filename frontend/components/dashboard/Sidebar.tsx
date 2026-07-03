"use client";

import Link from "next/link";

import {
  Home,
  PenSquare,
  FileText,
  BookOpen,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="hidden w-72 border-r bg-white lg:block">

      <div className="border-b p-6">

        <h1 className="text-2xl font-bold">

          LitClub CMS

        </h1>

      </div>

      <nav className="space-y-2 p-4">

        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-100"
        >

          <Home size={20} />

          Dashboard

        </Link>

        <Link
          href="/dashboard/blogs"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-100"
        >

          <BookOpen size={20} />

          Blogs

        </Link>

        <Link
          href="/dashboard/create"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-100"
        >

          <PenSquare size={20} />

          Create Blog

        </Link>

        <Link
          href="/dashboard/drafts"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-100"
        >

          <FileText size={20} />

          Drafts

        </Link>

        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-100"
        >

          <Settings size={20} />

          Settings

        </Link>

      </nav>

    </aside>
  );
}