import { BookOpen, Feather, Users, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">

      {/* Hero */}

      <section className="text-center">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-violet-600">
          About Maikada
        </p>

        <h1 className="mx-auto max-w-4xl text-6xl font-black leading-tight">
          A Home For
          <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            {" "}Writers
          </span>,
          Thinkers &
          Dreamers.
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">
          Maikada is a modern blogging platform built for people who
          love expressing ideas through stories, poetry,
          essays and thoughtful writing.
        </p>

      </section>

      {/* Features */}

      <section className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-3xl border bg-white p-8 shadow-lg">

          <BookOpen className="mb-5 h-10 w-10 text-violet-600" />

          <h2 className="mb-3 text-2xl font-bold">
            Read
          </h2>

          <p className="text-slate-600">
            Discover stories from talented writers.
          </p>

        </div>

        <div className="rounded-3xl border bg-white p-8 shadow-lg">

          <Feather className="mb-5 h-10 w-10 text-violet-600" />

          <h2 className="mb-3 text-2xl font-bold">
            Write
          </h2>

          <p className="text-slate-600">
            Publish articles with a beautiful editor.
          </p>

        </div>

        <div className="rounded-3xl border bg-white p-8 shadow-lg">

          <Users className="mb-5 h-10 w-10 text-violet-600" />

          <h2 className="mb-3 text-2xl font-bold">
            Community
          </h2>

          <p className="text-slate-600">
            Connect with fellow literature lovers.
          </p>

        </div>

        <div className="rounded-3xl border bg-white p-8 shadow-lg">

          <Sparkles className="mb-5 h-10 w-10 text-violet-600" />

          <h2 className="mb-3 text-2xl font-bold">
            Inspire
          </h2>

          <p className="text-slate-600">
            Every story has the power to inspire someone.
          </p>

        </div>

      </section>

      {/* Quote */}

      <section className="mt-28 rounded-[32px] bg-gradient-to-r from-violet-600 to-indigo-600 p-14 text-center text-white shadow-2xl">

        <h2 className="text-4xl font-black">
          "Stories are the oldest form of magic."
        </h2>

        <p className="mt-6 text-violet-100">
          — Maikada
        </p>

      </section>

    </main>
  );
}