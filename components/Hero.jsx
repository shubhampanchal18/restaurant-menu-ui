import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,146,60,0.28),_transparent_20%)] opacity-80" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="space-y-8 lg:pr-10">
          <span className="inline-flex rounded-full border border-orange-300/40 bg-orange-300/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.35em] text-orange-200">
            Restaurant UI Template
          </span>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
            The finest flavors from our kitchen to your table.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Experience premium restaurant design with bold imagery, polished layout, and smooth mobile-first responsiveness.
            Every section is crafted with reusable components and modern styling.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-400"
            >
              Explore menu
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/20"
            >
              Book a table
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-300">5.0</p>
              <p className="mt-3 text-lg font-semibold text-white">Chef’s pick</p>
            </div>
            <div className="rounded-3xl bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-300">30+</p>
              <p className="mt-3 text-lg font-semibold text-white">Menu items</p>
            </div>
            <div className="rounded-3xl bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-300">100%</p>
              <p className="mt-3 text-lg font-semibold text-white">Fresh ingredients</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
              alt="Gourmet dish"
              className="aspect-[4/3] w-full object-cover"
              width={720}
              height={540}
            />
            <div className="absolute inset-x-0 bottom-0 rounded-b-[2rem] bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-orange-300">From the chef</p>
              <h2 className="mt-3 text-xl font-semibold text-white">Smoked salmon plate</h2>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=80"
                alt="Dessert"
                className="aspect-[4/3] w-full object-cover"
                width={720}
                height={540}
              />
              <div className="absolute inset-x-0 bottom-0 rounded-b-[2rem] bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent p-5">
                <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Daily dessert</p>
                <h2 className="mt-3 text-xl font-semibold text-white">Berry tart</h2>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-5 text-slate-200">
              <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Freshly made</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">Seasonal ingredients</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                We source local produce and deliver a tasteful dining experience for every season.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
