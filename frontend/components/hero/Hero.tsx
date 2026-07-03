"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PenTool } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-100 via-white to-amber-100" />

      {/* Decorative Blobs */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl"
      />

      <motion.div
        animate={{
          y: [0, 25, 0],
          x: [0, -20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
        }}
        className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-orange-300/20 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="mb-6 rounded-full bg-white/70 px-5 py-2 text-sm font-semibold shadow"
        >
          ✨ Welcome to Maikada
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="max-w-5xl text-6xl font-black leading-tight tracking-tight md:text-8xl"
        >
          Every Story
          <br />

          <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">

            Deserves

          </span>

          <br />

          A Home.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: .4,
            duration: .8,
          }}
          className="mt-8 max-w-3xl text-xl leading-8 text-slate-600"
        >
          Maikada is a home for writers, poets,
          dreamers and storytellers.

          Publish articles, poems, essays and
          ideas beautifully.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: .8,
          }}
          className="mt-12 flex flex-wrap justify-center gap-5"
        >

          <Button
            asChild
            size="lg"
            className="rounded-full px-8"
          >

            <Link href="/blogs">

              Explore Blogs

              <ArrowRight className="ml-2 h-5 w-5" />

            </Link>

          </Button>

          <Button
            variant="outline"
            size="lg"
            asChild
            className="rounded-full px-8"
          >

            <Link href="/register">

              <PenTool className="mr-2 h-5 w-5" />

              Start Writing

            </Link>

          </Button>

        </motion.div>

        {/* Floating Cards */}

        <motion.div

          animate={{
            y: [0, -15, 0],
          }}

          transition={{
            repeat: Infinity,
            duration: 4,
          }}

          className="absolute left-16 top-44 hidden rounded-2xl bg-white/70 p-5 shadow-xl backdrop-blur lg:block"
        >

          📖 Poetry

        </motion.div>

        <motion.div

          animate={{
            y: [0, 18, 0],
          }}

          transition={{
            repeat: Infinity,
            duration: 5,
          }}

          className="absolute right-20 top-56 hidden rounded-2xl bg-white/70 p-5 shadow-xl backdrop-blur lg:block"
        >

          ✍ Essays

        </motion.div>

        <motion.div

          animate={{
            y: [0, -20, 0],
          }}

          transition={{
            repeat: Infinity,
            duration: 6,
          }}

          className="absolute bottom-28 left-32 hidden rounded-2xl bg-white/70 p-5 shadow-xl backdrop-blur lg:block"
        >

          📚 Stories

        </motion.div>

      </div>

    </section>
  );
}