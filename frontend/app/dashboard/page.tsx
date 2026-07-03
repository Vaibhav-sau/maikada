"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
  ImagePlus,
  PenSquare,
  Sparkles,
  Tag,
  FolderOpen,
} from "lucide-react";

import CategorySelect from "@/components/blog/CategorySelect";
import Editor from "@/components/editor/Editor";

import { createBlog } from "@/services/blog.service";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CreateBlogPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [coverImage, setCoverImage] =
    useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  async function publish() {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append("excerpt", excerpt);
      formData.append("content", content);
      formData.append("categoryId", category);

      tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
        .forEach((tag) => formData.append("tags", tag));

      if (coverImage) {
        formData.append("coverImage", coverImage);
      }

      await createBlog(formData);

      toast.success("Story published successfully!");

      router.push("/dashboard/blogs");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          "Failed to publish."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl space-y-10">

      {/* Header */}

      <div className="rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-10 text-white shadow-2xl">

        <p className="mb-2 flex items-center gap-2 uppercase tracking-[0.3em] text-violet-100">
          <Sparkles className="h-4 w-4" />
          Writing Studio
        </p>

        <h1 className="text-5xl font-black">
          Create a New Story
        </h1>

        <p className="mt-4 max-w-2xl text-violet-100">
          Every masterpiece starts with a blank page.
          Tell your story beautifully.
        </p>

      </div>

      {/* Form */}

      <div className="rounded-3xl border bg-white p-10 shadow-xl space-y-8">

        {/* Title */}

        <div>

          <Label className="mb-2 block text-base font-semibold">
            Title
          </Label>

          <Input
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            placeholder="Enter your blog title..."
            className="h-12"
          />

        </div>

        {/* Excerpt */}

        <div>

          <Label className="mb-2 block text-base font-semibold">
            Excerpt
          </Label>

          <Input
            value={excerpt}
            onChange={(e) =>
              setExcerpt(e.target.value)
            }
            placeholder="A short introduction..."
            className="h-12"
          />

        </div>

        {/* Two Columns */}

        <div className="grid gap-6 lg:grid-cols-2">

          <div>

            <Label className="mb-2 flex items-center gap-2">

              <FolderOpen className="h-4 w-4" />

              Category

            </Label>

            <CategorySelect
              value={category}
              onChange={setCategory}
            />

          </div>

          <div>

            <Label className="mb-2 flex items-center gap-2">

              <Tag className="h-4 w-4" />

              Tags

            </Label>

            <Input
              value={tags}
              onChange={(e) =>
                setTags(e.target.value)
              }
              placeholder="poetry, philosophy, fiction"
            />

          </div>

        </div>

        {/* Cover */}

        <div>

          <Label className="mb-3 flex items-center gap-2">

            <ImagePlus className="h-5 w-5" />

            Cover Image

          </Label>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 p-12 transition hover:border-violet-500 hover:bg-violet-50">

            <ImagePlus className="mb-4 h-10 w-10 text-violet-500" />

            <p className="font-semibold">
              Click to upload a cover image
            </p>

            <p className="mt-2 text-sm text-slate-500">
              PNG, JPG or WEBP
            </p>

            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                if (e.target.files?.length) {
                  setCoverImage(e.target.files[0]);
                }
              }}
            />

          </label>

          {coverImage && (
            <p className="mt-3 text-sm text-green-600">
              ✓ {coverImage.name}
            </p>
          )}

        </div>

        {/* Editor */}

        <div>

          <Label className="mb-3 flex items-center gap-2">

            <PenSquare className="h-5 w-5" />

            Content

          </Label>

          <Editor
            value={content}
            onChange={setContent}
          />

        </div>

        {/* Buttons */}

        <div className="flex flex-wrap gap-4 pt-4">

          <Button
            variant="outline"
            className="rounded-full px-8"
          >
            Save Draft
          </Button>

          <Button
            disabled={loading}
            onClick={publish}
            className="rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-8"
          >
            {loading
              ? "Publishing..."
              : "Publish Story"}
          </Button>

        </div>

      </div>

    </main>
  );
}