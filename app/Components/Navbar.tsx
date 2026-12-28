
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4">

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">

        <h1 className="text-2xl font-bold">
          NextLearn
        </h1>

        <div className="flex flex-wrap justify-center gap-4">

          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/counter">Counter</Link>
          <Link href="/toggle">Toggle</Link>
          <Link href="/users">Users</Link>
          <Link href="/notes">Notes</Link>

        </div>

      </div>

    </nav>
  );
}
