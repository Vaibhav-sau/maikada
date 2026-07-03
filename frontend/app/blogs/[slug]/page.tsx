import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock3, Eye, ArrowLeft } from "lucide-react";

import { getBlog } from "@/services/blog.service";

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function BlogDetailsPage({
  params,
}: PageProps) {
  const response = await getBlog(params.slug);

  const blog = response.data;

  return (
    <main className="bg-neutral-50">

      {/* Hero */}

      <section className="mx-auto max-w-5xl px-6 pt-16">

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-slate-500 transition hover:text-violet-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mb-6 flex flex-wrap items-center gap-3">

          <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
            {blog.category.name}
          </span>

          <div className="flex items-center gap-2 text-slate-500">
            <Clock3 className="h-4 w-4" />
            {blog.readingTime} min read
          </div>

          <div className="flex items-center gap-2 text-slate-500">
            <Eye className="h-4 w-4" />
            {blog.views} views
          </div>

        </div>

        <h1 className="max-w-4xl text-5xl font-black leading-tight lg:text-6xl">
          {blog.title}
        </h1>

        {blog.excerpt && (
          <p className="mt-8 text-xl leading-9 text-slate-600">
            {blog.excerpt}
          </p>
        )}

        <div className="mt-10 flex items-center gap-4">

          <Image
            src={
              blog.author.avatar ||
              `https://ui-avatars.com/api/?background=7c3aed&color=fff&name=${encodeURIComponent(
                blog.author.name
              )}`
            }
            alt={blog.author.name}
            width={56}
            height={56}
            className="rounded-full"
          />

          <div>

            <h3 className="font-semibold">
              {blog.author.name}
            </h3>

            <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">

              <Calendar className="h-4 w-4" />

              {new Date(
                blog.createdAt
              ).toLocaleDateString(undefined, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}

            </div>

          </div>

        </div>

      </section>

      {/* Cover */}

      <section className="mx-auto mt-14 max-w-6xl px-6">

        <div className="relative h-[520px] overflow-hidden rounded-3xl shadow-2xl">

          <Image
            src={
              blog.coverImage ||
              "https://placehold.co/1400x900?text=Maikada"
            }
            alt={blog.title}
            fill
            priority
            className="object-cover"
          />

        </div>

      </section>

      {/* Article */}

      <article className="mx-auto max-w-4xl px-6 py-20">

        <div
          className="prose prose-lg prose-slate max-w-none
          prose-headings:font-black
          prose-headings:text-slate-900
          prose-p:leading-9
          prose-img:rounded-2xl
          prose-a:text-violet-600
          prose-blockquote:border-violet-500"
          dangerouslySetInnerHTML={{
            __html: blog.content,
          }}
        />

      </article>

      {/* Tags */}

      <section className="mx-auto max-w-4xl px-6 pb-20">

        <h2 className="mb-5 text-xl font-bold">
          Tags
        </h2>

        <div className="flex flex-wrap gap-3">

          {blog.tags.map((tag: any) => (

            <span
              key={tag.id}
              className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium transition hover:bg-violet-100"
            >
              #{tag.name}
            </span>

          ))}

        </div>

      </section>

      {/* Author */}

      <section className="mx-auto mb-24 max-w-4xl rounded-3xl border bg-white p-10 shadow-xl">

        <div className="flex items-center gap-6">

          <Image
            src={
              blog.author.avatar ||
              `https://ui-avatars.com/api/?background=7c3aed&color=fff&name=${encodeURIComponent(
                blog.author.name
              )}`
            }
            alt={blog.author.name}
            width={80}
            height={80}
            className="rounded-full"
          />

          <div>

            <h2 className="text-2xl font-bold">
              {blog.author.name}
            </h2>

            <p className="mt-2 text-slate-600">
              {blog.author.bio ||
                "Writer at Maikada."}
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}