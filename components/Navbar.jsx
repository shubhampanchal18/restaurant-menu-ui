import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
          SavoryBites
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="text-sm font-medium text-slate-600 hover:text-slate-900">
            Home
          </a>
          <a href="#about" className="text-sm font-medium text-slate-600 hover:text-slate-900">
            About
          </a>
          <a href="#menu" className="text-sm font-medium text-slate-600 hover:text-slate-900">
            Menu
          </a>
          <Link href="/contact" className="text-sm font-medium text-orange-600 hover:text-orange-700">
            Contact
          </Link>
        </div>

        <Link
          href="/contact"
          className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 md:block"
        >
          Book a table
        </Link>
      </nav>
    </header>
  );
}