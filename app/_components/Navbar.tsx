import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-[#d9e4df] bg-white">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link href="/" className="text-xl font-bold text-[#17201d]">
          BABYGEAR
        </Link>
        <div className="flex items-center gap-2 text-sm font-medium">
          <Link
            href="/login"
            className="rounded-md px-3 py-2 text-[#39514a] transition-colors hover:bg-[#eef6f3] hover:text-[#17201d]"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-[#0f766e] px-4 py-2 text-white transition-colors hover:bg-[#0b5f59]"
          >
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}
