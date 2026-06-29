export default function HomePage() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center px-6 text-center">

      <h1 className="text-6xl font-bold">

        Welcome to the Literature Club

      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-600">

        Read poems, stories, essays and articles written by our talented
        members.

      </p>

      <div className="mt-10 flex gap-4">

        <button className="rounded-lg bg-black px-6 py-3 text-white">

          Explore Blogs

        </button>

        <button className="rounded-lg border px-6 py-3">

          Join Club

        </button>

      </div>

    </section>
  );
}