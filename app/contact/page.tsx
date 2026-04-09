import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">Contact</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">Reserve your table or send us a message.</h1>
          </div>
          <Link href="/" className="text-sm font-medium text-orange-600 hover:text-orange-700">
            ← Back to home
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg">
            <h2 className="text-2xl font-semibold text-slate-950">Send a message</h2>
            <form className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Name</span>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Email</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Message</span>
                <textarea
                  rows={5}
                  placeholder="Tell us what you'd like to order or ask about our menu"
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600"
              >
                Send message
              </button>
            </form>
          </section>

          <aside className="space-y-8 rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-slate-100 shadow-lg">
            <div>
              <h3 className="text-xl font-semibold">Open hours</h3>
              <p className="mt-3 text-sm text-slate-300">Mon - Fri: 11:00 AM - 10:00 PM</p>
              <p className="text-sm text-slate-300">Sat - Sun: 9:00 AM - 11:00 PM</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Location</h3>
              <p className="mt-3 text-sm text-slate-300">MG Road, Near Regal Square, Indore (M.P.)</p>
              <a href="https://www.google.com/maps/search/MG+Road+Indore+Madhya+Pradesh" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex text-sm text-orange-300 hover:text-orange-200">
                📍 View on Google Maps
              </a>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Contact</h3>
              <p className="mt-3 text-sm text-slate-300">hello@savorybites.com</p>
              <p className="text-sm text-slate-300">+91 731 123 4567</p>
            </div>
          </aside>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-semibold text-slate-950">📍 Find us on the map</h2>
          <div className="mt-8 overflow-hidden rounded-[2rem] shadow-lg border border-slate-200">
            <iframe
              width="100%"
              height="400"
              frameBorder="0"
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.1234567890123!2d75.8577258!3d22.7195687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sMG%20Road%2C%20Indore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
