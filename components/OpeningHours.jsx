export default function OpeningHours() {
  const hours = [
    { day: "Monday - Friday", time: "11:00 AM - 10:00 PM" },
    { day: "Saturday", time: "9:00 AM - 11:00 PM" },
    { day: "Sunday", time: "9:00 AM - 10:00 PM" },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">Opening hours</p>
          <h2 className="mt-4 text-4xl font-semibold text-slate-900 sm:text-5xl">We're open for you</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Join us during our hours to enjoy fresh cuisine, great service, and a welcoming atmosphere.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hours.map((item, idx) => (
            <div key={idx} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-center shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">{item.day}</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">🕒</p>
              <p className="mt-4 text-lg font-semibold text-slate-900">{item.time}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] border-2 border-orange-300 bg-orange-50 p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-600">Special notice</p>
          <p className="mt-4 text-xl font-semibold text-slate-900">We may have extended hours on holidays.</p>
          <p className="mt-3 text-slate-600">Call us at +1 (555) 014-7890 for more information.</p>
        </div>
      </div>
    </section>
  );
}
