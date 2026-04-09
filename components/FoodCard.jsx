import Image from "next/image";

export default function FoodCard({ title, price, category, description, image, rating, reviews, popular }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 w-full overflow-hidden">
        <Image src={image} alt={title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        {popular && (
          <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
            🔥 Popular
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">
            {category}
          </span>
          <h3 className="mt-5 text-2xl font-semibold text-slate-900">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
          {rating && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-900">⭐ {rating}</span>
              <span className="text-xs text-slate-500">({reviews} reviews)</span>
            </div>
          )}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-xl font-semibold text-slate-900">₹{price}</span>
          <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
