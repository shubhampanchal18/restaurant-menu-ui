export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <h2 className="text-lg font-semibold text-white">SavoryBites</h2>
          <p className="mt-2 text-sm text-slate-400">A modern restaurant experience built with Next.js and Tailwind CSS.</p>
        </div>
        <p className="text-sm">© 2026 SavoryBites. All rights reserved.</p>
      </div>
    </footer>
  );
}