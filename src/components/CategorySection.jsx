"use client";

import { motion as Motion } from "framer-motion";
import {
  Apple,
  BadgeCheck,
  Bean,
  Coffee,
  Cookie,
  Dumbbell,
  GlassWater,
  Leaf,
  Milk,
  Nut,
  PackageCheck,
  Salad,
  Sandwich,
  Sparkles,
  Sprout,
  Vegan,
  Wheat,
} from "lucide-react";

const categories = [
  {
    title: "New Launches",
    description: "Limited seasonal spreads and pantry blends with clean labels.",
    icon: Leaf,
    tone: "from-emerald-50 to-white",
  },
  {
    title: "Protein",
    description: "Smooth plant protein and high-energy staples for everyday fuel.",
    icon: Dumbbell,
    tone: "from-rose-50 to-white",
  },
  {
    title: "Breakfast",
    description: "Nut butters, oats, and wholesome bowls for slow premium mornings.",
    icon: Coffee,
    tone: "from-amber-50 to-white",
  },
];

const logoMarks = [
  { label: "Organic", icon: Leaf, accent: "text-emerald-600" },
  { label: "Sprouted", icon: Sprout, accent: "text-lime-600" },
  { label: "Plant protein", icon: Dumbbell, accent: "text-rose-500" },
  { label: "Clean label", icon: BadgeCheck, accent: "text-sky-600" },
  { label: "Whole grain", icon: Wheat, accent: "text-amber-600" },
  { label: "Nut butter", icon: Nut, accent: "text-orange-600" },
  { label: "Breakfast", icon: Coffee, accent: "text-stone-600" },
  { label: "Fresh fruit", icon: Apple, accent: "text-red-500" },
  { label: "Dairy", icon: Milk, accent: "text-blue-500" },
  { label: "Hydration", icon: GlassWater, accent: "text-cyan-600" },
  { label: "Vegan", icon: Vegan, accent: "text-green-600" },
  { label: "Pantry", icon: PackageCheck, accent: "text-indigo-500" },
  { label: "Snack", icon: Cookie, accent: "text-yellow-700" },
  { label: "Beans", icon: Bean, accent: "text-emerald-700" },
  { label: "Salads", icon: Salad, accent: "text-teal-600" },
  { label: "Toast", icon: Sandwich, accent: "text-pink-500" },
  { label: "Daily craft", icon: Sparkles, accent: "text-rose-500" },
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function LogoFlow() {
  const repeatedLogoMarks = [...logoMarks, ...logoMarks];

  return (
    <Motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mb-14 max-w-6xl overflow-hidden rounded-[1.4rem] border border-white/75 bg-white/50 py-4 shadow-[0_18px_60px_rgba(151,71,97,0.09)] backdrop-blur-2xl"
      aria-label="PurelyCo pantry icons"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white/90 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white/90 to-transparent" />

      <Motion.div
        aria-hidden="true"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        className="flex w-max items-center gap-3 px-3"
      >
        {repeatedLogoMarks.map((mark, index) => {
          const Icon = mark.icon;

          return (
            <span
              key={`${mark.label}-${index}`}
              className="inline-flex h-14 min-w-max items-center gap-3 rounded-full border border-white/80 bg-white/70 px-4 text-sm font-semibold text-[#4f3f41] shadow-[0_12px_30px_rgba(151,71,97,0.08)]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#fff7f8]">
                <Icon className={`h-5 w-5 ${mark.accent}`} />
              </span>
              <span className="whitespace-nowrap">{mark.label}</span>
            </span>
          );
        })}
      </Motion.div>
    </Motion.div>
  );
}

export default function CategorySection() {
  return (
    <section id="categories" className="px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <LogoFlow />

        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-500">
            Curated Collections
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#241717] sm:text-5xl">
            Organic essentials, edited with restraint.
          </h2>
        </Motion.div>

        <Motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Motion.article
                key={category.title}
                variants={card}
                whileHover={{ y: -10, scale: 1.018 }}
                className={`group rounded-[2rem] border border-white/75 bg-gradient-to-br ${category.tone} p-7 shadow-[0_18px_60px_rgba(151,71,97,0.1)] backdrop-blur-2xl transition-shadow hover:shadow-[0_26px_80px_rgba(151,71,97,0.16)]`}
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/75 text-rose-500 shadow-[0_14px_30px_rgba(151,71,97,0.12)] transition group-hover:scale-105">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#241717]">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#756365]">
                  {category.description}
                </p>
              </Motion.article>
            );
          })}
        </Motion.div>
      </div>
    </section>
  );
}
