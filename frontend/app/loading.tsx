export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20 animate-pulse">

      {/* Hero Skeleton */}

      <div className="mb-20 space-y-6">

        <div className="h-5 w-40 rounded-full bg-slate-200" />

        <div className="h-14 w-2/3 rounded-xl bg-slate-200" />

        <div className="h-14 w-1/2 rounded-xl bg-slate-200" />

        <div className="h-6 w-3/4 rounded-xl bg-slate-200" />

      </div>

      {/* Featured Skeleton */}

      <div className="mb-20 overflow-hidden rounded-3xl border bg-white shadow">

        <div className="grid lg:grid-cols-2">

          <div className="h-[420px] bg-slate-200" />

          <div className="space-y-6 p-10">

            <div className="h-6 w-32 rounded-full bg-slate-200" />

            <div className="h-14 w-full rounded-xl bg-slate-200" />

            <div className="h-14 w-3/4 rounded-xl bg-slate-200" />

            <div className="h-5 w-full rounded-xl bg-slate-200" />

            <div className="h-5 w-5/6 rounded-xl bg-slate-200" />

            <div className="mt-10 h-12 w-44 rounded-full bg-slate-200" />

          </div>

        </div>

      </div>

      {/* Cards */}

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {[1, 2, 3].map((item) => (

          <div
            key={item}
            className="overflow-hidden rounded-3xl border bg-white shadow"
          >

            <div className="h-64 bg-slate-200" />

            <div className="space-y-5 p-6">

              <div className="h-6 w-28 rounded-full bg-slate-200" />

              <div className="h-8 w-full rounded-xl bg-slate-200" />

              <div className="h-8 w-3/4 rounded-xl bg-slate-200" />

              <div className="h-5 w-full rounded-xl bg-slate-200" />

              <div className="h-5 w-5/6 rounded-xl bg-slate-200" />

            </div>

          </div>

        ))}

      </div>

    </main>
  );
}