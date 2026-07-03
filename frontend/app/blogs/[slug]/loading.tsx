export default function BlogLoading() {
  return (
    <main className="mx-auto max-w-5xl animate-pulse px-6 py-20">

      <div className="h-6 w-40 rounded bg-slate-200" />

      <div className="mt-10 h-16 w-3/4 rounded-xl bg-slate-200" />

      <div className="mt-6 h-6 w-full rounded bg-slate-200" />

      <div className="mt-3 h-6 w-2/3 rounded bg-slate-200" />

      <div className="mt-12 h-[450px] rounded-3xl bg-slate-200" />

      <div className="mt-14 space-y-5">

        {[1,2,3,4,5,6].map((i)=>(

          <div
            key={i}
            className="h-5 rounded bg-slate-200"
          />

        ))}

      </div>

    </main>
  );
}