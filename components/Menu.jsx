"use client";

import { useMemo, useState } from "react";
import FoodCard from "./FoodCard";

const categories = ["All", "Pizza", "Burger", "Dessert", "Drinks"];

const foods = [
  {
    title: "Margherita Pizza",
    price: 1000,
    category: "Pizza",
    description: "Classic tomato, fresh mozzarella, basil, and olive oil.",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 342,
    popular: true,
  },
  {
    title: "Spicy Chicken Burger",
    price: 900,
    category: "Burger",
    description: "Grilled chicken patty with pepper sauce and crunchy slaw.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviews: 289,
    popular: true,
  },
  {
    title: "Berry Cheesecake",
    price: 750,
    category: "Dessert",
    description: "Creamy cheesecake topped with seasonal berries.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 215,
    popular: false,
  },
  {
    title: "Citrus Iced Tea",
    price: 400,
    category: "Drinks",
    description: "Refreshing iced tea with lemon and mint.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviews: 178,
    popular: false,
  },
  {
    title: "Veggie Pizza",
    price: 1100,
    category: "Pizza",
    description: "Roasted peppers, zucchini, onions, and feta cheese.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 198,
    popular: false,
  },
  {
    title: "Classic Beef Burger",
    price: 1000,
    category: "Burger",
    description: "Juicy beef patty, cheddar, pickles, and house sauce.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 412,
    popular: true,
  },
];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartItems, setCartItems] = useState(0);

  const filteredFoods = useMemo(
    () => foods.filter((food) => selectedCategory === "All" || food.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <section id="menu" className="mx-auto max-w-7xl px-6 py-20 md:px-8">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">Menu highlights</p>
        <h2 className="mt-4 text-4xl font-semibold text-slate-900 sm:text-5xl">Explore our chef-crafted dishes.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          Choose a category to discover our best-selling plates, desserts, and drinks made for every occasion.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 rounded-full bg-slate-100 p-2 shadow-inner shadow-slate-100/70 md:justify-start">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              selectedCategory === category
                ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                : "bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filteredFoods.map((food) => (
          <FoodCard key={food.title} {...food} />
        ))}
      </div>

      <div className="mt-12 rounded-[2rem] border border-slate-200 bg-slate-950 px-6 py-8 text-white shadow-lg">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Ready to order?</p>
            <h3 className="mt-2 text-2xl font-semibold">Your meal is just one click away.</h3>
          </div>
          <button
            type="button"
            onClick={() => setCartItems((count) => count + 1)}
            className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-400"
          >
            Add a meal to cart
          </button>
        </div>
        <p className="mt-4 text-sm text-slate-300">
          {cartItems > 0
            ? `${cartItems} item${cartItems === 1 ? "" : "s"} added to your cart.`
            : "No items in your cart yet. Browse our dishes and add your favorites."}
        </p>
      </div>
    </section>
  );
}
