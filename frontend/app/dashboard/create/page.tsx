"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import CategorySelect from "@/components/blog/CategorySelect";
import Editor from "@/components/editor/Editor";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { createBlog } from "@/services/blog.service";

export default function CreateBlogPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);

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
        .forEach((tag) => {
          formData.append("tags", tag);
        });

      if (coverImage) {
        formData.append("coverImage", coverImage);
      }

      await createBlog(formData);

      toast.success("Blog created successfully!");

      router.push("/dashboard/blogs");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          "Failed to create blog."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto max-w-5xl">

      <CardHeader>
        <CardTitle className="text-3xl">
          Create Blog
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        <div>
          <Label>Title</Label>

          <Input
            placeholder="Enter blog title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />
        </div>

        <div>
          <Label>Excerpt</Label>

          <Input
            placeholder="Short description"
            value={excerpt}
            onChange={(e) =>
              setExcerpt(e.target.value)
            }
          />
        </div>

        <div>
          <Label>Content</Label>

          <Editor
            value={content}
            onChange={setContent}
          />
        </div>

        <div>

  <Label>

    Category

  </Label>

  <CategorySelect
    value={category}
    onChange={setCategory}
  />

</div>

        <div>
          <Label>Tags</Label>

          <Input
            placeholder="react,nodejs,typescript"
            value={tags}
            onChange={(e) =>
              setTags(e.target.value)
            }
          />
        </div>

        <div>
          <Label>Cover Image</Label>

          <Input
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files?.length) {
                setCoverImage(e.target.files[0]);
              }
            }}
          />
        </div>

        <div className="flex gap-4">

          <Button
            variant="outline"
            type="button"
          >
            Save Draft
          </Button>

          <Button
            type="button"
            disabled={loading}
            onClick={publish}
          >
            {loading
              ? "Publishing..."
              : "Publish"}
          </Button>

        </div>

      </CardContent>

    </Card>
  );
}