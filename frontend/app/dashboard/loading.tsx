export default function DashboardLoading() {
  return (
    <main className="animate-pulse space-y-10">

      <div className="h-48 rounded-3xl bg-slate-200" />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {[1, 2, 3, 4].map((i) => (

          <div
            key={i}
            className="h-36 rounded-3xl bg-slate-200"
          />

        ))}

      </div>

    </main>
  );
}