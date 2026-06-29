import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8">

        <Link
          href="/"
          className="text-2xl font-bold"
        >
          Literature Club
        </Link>

        <div className="flex gap-8">

          <Link href="/">Home</Link>

          <Link href="/blogs">Blogs</Link>

          <Link href="/about">About</Link>

          <Link href="/login">Login</Link>

        </div>

      </div>

    </nav>
  );
}