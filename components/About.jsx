export default function About() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">About us</p>
            <h2 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">We craft meals that feel like home.</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              SavoryBites offers a polished dining experience for guests who want bold flavors, approachable menus, and a modern restaurant design.
              Our chefs use fresh ingredients, seasonal menus, and thoughtful presentation to bring every dish to life.
            </p>
          </div>

          <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-lg">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Fresh ingredients</p>
              <p className="mt-2 text-slate-600">Crafted daily from premium, locally sourced produce and proteins.</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Modern dining</p>
              <p className="mt-2 text-slate-600">A clean, responsive layout for every screen and every guest.</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Fast service</p>
              <p className="mt-2 text-slate-600">Enjoy great food with an easy ordering experience and quick table reservations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
