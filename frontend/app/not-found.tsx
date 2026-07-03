import Link from "next/link";
import { BookOpen, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-violet-50 px-6">

      <div className="max-w-2xl text-center">

        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-2xl">

          <BookOpen className="h-10 w-10"/>

        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-violet-600">
          404 Error
        </p>

        <h1 className="text-7xl font-black">
          Lost in the
          <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            {" "}Library
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-slate-600">
          The page you're looking for doesn't exist,
          but there are thousands of beautiful stories
          waiting to be discovered.
        </p>

        <Link
          href="/"
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
        >
          <ArrowLeft className="h-5 w-5"/>
          Back Home
        </Link>

      </div>

    </main>
  );
}