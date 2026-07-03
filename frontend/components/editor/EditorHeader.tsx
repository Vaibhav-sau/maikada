"use client";

import { Save, SendHorizontal, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Props {
  saving: boolean;
  publishing: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
}

export default function EditorHeader({
  saving,
  publishing,
  onSaveDraft,
  onPublish,
}: Props) {
  return (
    <header className="sticky top-20 z-30 mb-8 rounded-2xl border bg-white/90 p-4 shadow backdrop-blur">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-4">

          <Link
            href="/dashboard"
            className="rounded-xl p-2 transition hover:bg-slate-100"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>

          <div>

            <h1 className="text-2xl font-bold">

              Create Story

            </h1>

            <p className="text-sm text-slate-500">

              Craft something memorable.

            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <Button
            variant="outline"
            disabled={saving}
            onClick={onSaveDraft}
          >
            <Save className="mr-2 h-4 w-4" />

            {saving ? "Saving..." : "Save Draft"}
          </Button>

          <Button
            disabled={publishing}
            onClick={onPublish}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
          >
            <SendHorizontal className="mr-2 h-4 w-4" />

            {publishing ? "Publishing..." : "Publish"}
          </Button>

        </div>

      </div>

    </header>
  );
}