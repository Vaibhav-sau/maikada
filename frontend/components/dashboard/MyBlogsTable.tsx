"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import {
  Eye,
  Pencil,
  Trash2,
  Search,
  Plus,
  CalendarDays,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Blog {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  views: number;
  readingTime: number;
  createdAt: string;

  category: {
    name: string;
  };
}

interface Props {
  blogs: Blog[];

  onDelete(id: string): void;
}

export default function MyBlogsTable({
  blogs,
  onDelete,
}: Props) {
  const [search, setSearch] = useState("");

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) =>
      blog.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [blogs, search]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-black">

            My Stories

          </h1>

          <p className="mt-2 text-slate-500">

            Manage everything you've written.

          </p>

        </div>

        <Button asChild>

          <Link href="/dashboard/create">

            <Plus className="mr-2 h-4 w-4"/>

            New Story

          </Link>

        </Button>

      </div>

      {/* Search */}

      <div className="relative max-w-md">

        <Search className="absolute left-4 top-3 h-5 w-5 text-slate-400"/>

        <Input
          placeholder="Search your stories..."
          className="pl-11"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-3xl border bg-white shadow">

        <Table>

          <TableHeader>

            <TableRow>

              <TableHead>

                Title

              </TableHead>

              <TableHead>

                Category

              </TableHead>

              <TableHead>

                Status

              </TableHead>

              <TableHead>

                Views

              </TableHead>

              <TableHead>

                Reading

              </TableHead>

              <TableHead>

                Created

              </TableHead>

              <TableHead className="text-right">

                Actions

              </TableHead>

            </TableRow>

          </TableHeader>

          <TableBody>

            {filteredBlogs.length === 0 ? (

              <TableRow>

                <TableCell
                  colSpan={7}
                  className="py-20 text-center text-slate-500"
                >

                  No stories found.

                </TableCell>

              </TableRow>

            ) : (

              filteredBlogs.map((blog) => (

                <TableRow key={blog.id}>

                  <TableCell>

                    <div>

                      <p className="font-semibold">

                        {blog.title}

                      </p>

                      <p className="text-xs text-slate-500">

                        /{blog.slug}

                      </p>

                    </div>

                  </TableCell>

                  <TableCell>

                    {blog.category.name}

                  </TableCell>

                  <TableCell>

                    {blog.published ? (

                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">

                        Published

                      </span>

                    ) : (

                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">

                        Draft

                      </span>

                    )}

                  </TableCell>

                  <TableCell>

                    <div className="flex items-center gap-2">

                      <Eye className="h-4 w-4"/>

                      {blog.views}

                    </div>

                  </TableCell>

                  <TableCell>

                    {blog.readingTime} min

                  </TableCell>

                  <TableCell>

                    <div className="flex items-center gap-2">

                      <CalendarDays className="h-4 w-4"/>

                      {new Date(
                        blog.createdAt
                      ).toLocaleDateString()}

                    </div>

                  </TableCell>

                  <TableCell>

                    <div className="flex justify-end gap-2">

                      <Button
                        size="icon"
                        variant="outline"
                        asChild
                      >

                        <Link
                          href={`/dashboard/edit/${blog.id}`}
                        >

                          <Pencil className="h-4 w-4"/>

                        </Link>

                      </Button>

                      <Button
                        size="icon"
                        variant="destructive"
                        onClick={() =>
                          onDelete(blog.id)
                        }
                      >

                        <Trash2 className="h-4 w-4"/>

                      </Button>

                    </div>

                  </TableCell>

                </TableRow>

              ))

            )}

          </TableBody>

        </Table>

      </div>

    </div>
  );
}