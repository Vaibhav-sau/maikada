"use client";

import { motion } from "framer-motion";
import LoginForm from "@/components/forms/LoginForm";
import { BookOpenText, Quote } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-violet-50">

      {/* Background Blobs */}

      <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-violet-300/20 blur-[140px]" />

      <div className="absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full bg-amber-300/20 blur-[150px]" />

      {/* Left Side */}

      <section className="hidden w-1/2 items-center justify-center px-16 lg:flex">

        <motion.div
          initial={{
            opacity: 0,
            x: -50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="max-w-xl"
        >

          <div className="mb-8 flex items-center gap-4">

            <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-4 text-white shadow-xl">

              <BookOpenText className="h-8 w-8" />

            </div>

            <h1 className="text-5xl font-black">
              Maikada
            </h1>

          </div>

          <h2 className="text-6xl font-black leading-tight">

            Where

            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              {" "}Words{" "}
            </span>

            Become Stories.

          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Join a growing community of writers,
            poets and storytellers.
            Share your thoughts beautifully.
          </p>

          <div className="mt-14 rounded-3xl border border-white/40 bg-white/60 p-8 shadow-xl backdrop-blur-xl">

            <Quote className="mb-5 h-8 w-8 text-violet-600" />

            <p className="italic leading-8 text-slate-700">
              "There is no greater agony than
              bearing an untold story inside you."
            </p>

            <p className="mt-4 font-semibold">
              — Maya Angelou
            </p>

          </div>

        </motion.div>

      </section>

      {/* Right Side */}

      <section className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="w-full max-w-md rounded-3xl border border-white/40 bg-white/70 p-8 shadow-2xl backdrop-blur-xl"
        >

          <LoginForm />

        </motion.div>

      </section>

    </main>
  );
}