"use client";

import { motion as Motion } from "framer-motion";
import { Plus, ShoppingCart, Star } from "lucide-react";

const products = [
  {
    title: "Classic Peanut Butter",
    description: "Stone-ground peanuts, sea salt, and nothing else.",
    price: "$18.00",
    badge: "Organic",
    image:
      "https://images.unsplash.com/photo-1554835928-9c3d97feed53?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Vanilla Protein Blend",
    description: "Creamy plant protein for shakes, oats, and baking.",
    price: "$32.00",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1652769677191-dec94ca08c19?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Breakfast Ritual Kit",
    description: "Granola, nut butter, and fruit-forward morning fuel.",
    price: "$45.00",
    badge: "Best Value",
    image:
      "https://images.unsplash.com/photo-1642339800099-921df1a0a958?auto=format&fit=crop&w=900&q=85",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ProductSection() {
  return (
    <section id="products" className="relative px-5 py-20 sm:px-8 lg:px-12">
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-white/80 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-500">
              Signature Selection
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-[#241717] sm:text-5xl">
              Pantry icons with a polished finish.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#241717]/10 bg-white/60 px-5 text-sm font-semibold text-[#241717] shadow-[0_12px_30px_rgba(151,71,97,0.09)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-rose-200 hover:text-rose-500"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            View cart
          </a>
        </Motion.div>

        <Motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {products.map((product) => (
            <Motion.article
              key={product.title}
              variants={item}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[2rem] border border-white/75 bg-white/55 shadow-[0_18px_60px_rgba(151,71,97,0.11)] backdrop-blur-2xl transition hover:shadow-[0_30px_90px_rgba(151,71,97,0.18)]"
            >
              <div className="relative h-80 overflow-hidden rounded-b-[2rem] bg-rose-50">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-5 top-5 rounded-full border border-white/70 bg-white/75 px-3 py-1 text-xs font-semibold text-rose-500 shadow-[0_12px_30px_rgba(151,71,97,0.14)] backdrop-blur-xl">
                  {product.badge}
                </span>
                <Motion.button
                  type="button"
                  aria-label={`Add ${product.title} to cart`}
                  whileTap={{ scale: 0.95 }}
                  className="absolute bottom-5 right-5 grid h-12 w-12 translate-y-7 place-items-center rounded-full bg-[#241717] text-white opacity-0 shadow-[0_18px_40px_rgba(36,23,23,0.24)] transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-rose-500"
                >
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </Motion.button>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-[#241717]">
                  {product.title}
                </h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-[#756365]">
                  {product.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <strong className="text-lg font-semibold text-[#241717]">
                    {product.price}
                  </strong>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-400">
                    Fresh
                  </span>
                </div>
              </div>
            </Motion.article>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}
