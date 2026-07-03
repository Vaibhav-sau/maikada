"use client";

import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const user = useAuthStore(
    (state) => state.user
  );

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8">

      <h2 className="text-xl font-semibold">

        Dashboard

      </h2>

      <div className="flex items-center gap-4">

        <div className="text-right">

          <p className="font-medium">

            {user?.name}

          </p>

          <p className="text-sm text-slate-500">

            @{user?.username}

          </p>

        </div>

      </div>

    </header>
  );
}