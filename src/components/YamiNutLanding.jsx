"use client";

import { useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  BadgeCheck,
  Bean,
  Coffee,
  Dumbbell,
  Flame,
  GlassWater,
  Leaf,
  Minus,
  Nut,
  Plus,
  Sparkles,
  Star,
  Wheat,
} from "lucide-react";

const nutProducts = [
  {
    name: "Classic Smooth",
    description: "Velvety texture that melts on toast. The ultimate breakfast companion.",
    price: 10,
    image: "/seven.png",
    tone: "from-[#7f432b] to-[#552718]",
  },
  {
    name: "Extra Crunchy",
    description: "Packed with chunky roasted pieces for the perfect bite and crunch.",
    price: 10,
    image: "/eight.png",
    tone: "from-[#8f4c2c] to-[#5b2b18]",
  },
  {
    name: "Wild Honey",
    description: "Infused with raw organic honey for a subtle, natural sweetness.",
    price: 12,
    image: "/second.png",
    tone: "from-[#8a4b2f] to-[#4c2417]",
  },
  {
    name: "Dark Choco",
    description: "The ultimate indulgence. 70% dark cacao blended with creamy nuts.",
    price: 14,
    image: "/five.png",
    tone: "from-[#6c351f] to-[#2b120c]",
  },
];

const heroFlavors = [
  { name: "Honey Gold", price: 12, color: "#df9c3b" },
  { name: "Forest Roast", price: 14, color: "#6f8b5e" },
  { name: "Cocoa Silk", price: 16, color: "#8a4d34" },
];

const benefits = [
  {
    title: "Protein Rich",
    text: "Every serving is packed with essential proteins and healthy fats for your energy.",
    icon: Dumbbell,
  },
  {
    title: "Stone Ground",
    text: "Slowly ground using traditional methods to preserve maximum flavor and texture.",
    icon: Wheat,
  },
  {
    title: "100% Organic",
    text: "No palm oil, no added sugars. Just pure, organic roasted peanuts and salt.",
    icon: Leaf,
  },
];

const whyPoints = [
  {
    title: "Unique Roast",
    text: "Small-batch roasting for deep flavor profile.",
    icon: Flame,
    side: "left",
    slot: "top",
  },
  {
    title: "Freshness",
    text: "Milled to order so it reaches you at peak flavor.",
    icon: Coffee,
    side: "right",
    slot: "top",
  },
  {
    title: "Pure Origins",
    text: "Sourced from single-origin organic farms.",
    icon: Nut,
    side: "left",
    slot: "middle",
  },
  {
    title: "Eco-Glass",
    text: "Infinite recyclability with our premium jars.",
    icon: GlassWater,
    side: "right",
    slot: "middle",
  },
  {
    title: "No Additives",
    text: "Strictly peanuts and a pinch of salt.",
    icon: BadgeCheck,
    side: "left",
    slot: "bottom",
  },
  {
    title: "Artisan Crafted",
    text: "Hand-finished for consistent premium quality.",
    icon: Sparkles,
    side: "right",
    slot: "bottom",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function PeanutJar({ compact = false, label = "Yami Nut", className = "" }) {
  return (
    <Motion.div
      animate={{ y: compact ? [0, -5, 0] : [0, -12, 0] }}
      transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      className={`relative mx-auto ${compact ? "h-64 w-44" : "h-[26rem] w-72"} ${className}`}
    >
      <div className="absolute left-1/2 top-2 h-10 w-[70%] -translate-x-1/2 rounded-t-xl bg-[#c69642] shadow-[inset_0_-8px_10px_rgba(84,45,15,0.28)]">
        {Array.from({ length: 16 }).map((_, index) => (
          <span
            key={index}
            className="absolute top-1 h-8 w-px bg-[#f7d47d]/70"
            style={{ left: `${8 + index * 5.6}%` }}
          />
        ))}
      </div>
      <div className="absolute left-1/2 top-11 h-[78%] w-[86%] -translate-x-1/2 overflow-hidden rounded-[1.3rem] border border-[#5b2a15]/15 bg-[#d99332] shadow-[inset_0_18px_34px_rgba(255,227,141,0.38),inset_0_-28px_34px_rgba(91,44,15,0.28),0_28px_45px_rgba(44,16,8,0.3)]">
        <div className="absolute inset-x-3 top-8 h-28 rounded-[45%] bg-[#efbd5a]/80 blur-[2px]" />
        <div className="absolute left-8 top-16 h-28 w-8 rounded-full bg-white/24 blur-sm" />
        <div className="absolute inset-x-5 top-32 rounded-xl bg-[#f7eee1] px-4 py-5 text-center text-[#4e2113] shadow-[0_10px_20px_rgba(76,31,12,0.16)]">
          <p className="text-[11px] font-black uppercase">Stone Ground</p>
          <h3 className="mt-1 text-2xl font-black leading-none">{label}</h3>
          <p className="mt-1 text-[10px] font-black uppercase text-[#9d5a25]">Peanut Butter</p>
          <p className="mt-3 border-t border-[#8f5528]/20 pt-2 text-[9px] font-black uppercase">
            Safe work
          </p>
        </div>
        <div className="absolute right-4 top-24 h-44 w-8 rounded bg-white/80 [writing-mode:vertical-rl] text-center text-[7px] font-black uppercase tracking-normal text-[#5d2b17]">
          natural batch
        </div>
      </div>
      <div className="absolute bottom-1 left-1/2 h-5 w-[74%] -translate-x-1/2 rounded-full bg-black/18 blur-md" />
    </Motion.div>
  );
}

function AddCartPill() {
  return (
    <Motion.button
      type="button"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="absolute left-1/2 top-[48%] z-20 flex h-14 w-48 -translate-x-1/2 items-center justify-between rounded-full border border-[#4a1d10]/10 bg-white/90 px-5 text-sm font-black text-[#4a1d10] shadow-[0_16px_28px_rgba(63,25,12,0.18)] backdrop-blur-xl"
    >
      Add to cart
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#4a1d10] text-white">
        <Plus className="h-4 w-4" aria-hidden="true" />
      </span>
    </Motion.button>
  );
}

function QuantityControl() {
  const [count, setCount] = useState(0);

  return (
    <span className="inline-flex h-7 items-center rounded-full bg-[#512313]/70 px-2 text-xs font-black text-[#f7dfc8]">
      <button
        type="button"
        onClick={() => setCount((value) => Math.max(0, value - 1))}
        className="grid h-5 w-5 place-items-center rounded-full hover:bg-white/10"
        aria-label="Decrease quantity"
      >
        <Minus className="h-3 w-3" aria-hidden="true" />
      </button>
      <span className="min-w-5 text-center">{count}</span>
      <button
        type="button"
        onClick={() => setCount((value) => value + 1)}
        className="grid h-5 w-5 place-items-center rounded-full hover:bg-white/10"
        aria-label="Increase quantity"
      >
        <Plus className="h-3 w-3" aria-hidden="true" />
      </button>
    </span>
  );
}

function BenefitCard({ benefit, index }) {
  const Icon = benefit.icon;

  return (
    <Motion.div
      variants={fadeUp}
      className={`flex gap-5 ${index > 0 ? "lg:border-l lg:border-[#81503b] lg:pl-10" : ""}`}
    >
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-[#c38a62] text-[#f1c18f]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-lg font-black text-[#fff2df]">{benefit.title}</h3>
        <p className="mt-2 max-w-xs text-xs leading-5 text-[#cfa98f]">{benefit.text}</p>
      </div>
    </Motion.div>
  );
}

function ProductCard({ product }) {
  return (
    <Motion.article
      variants={fadeUp}
      whileHover={{ y: -10, rotate: 0.6 }}
      className={`overflow-hidden rounded-[1.6rem] bg-gradient-to-br ${product.tone} p-6 shadow-[0_26px_60px_rgba(25,9,4,0.22)]`}
    >
      <div className="grid h-44 place-items-center overflow-hidden rounded-sm bg-[#f0d0a3]/10">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 hover:scale-110"
          loading="lazy"
        />
      </div>
      <h3 className="mt-5 text-lg font-black text-[#fff2df]">{product.name}</h3>
      <p className="mt-2 min-h-12 text-xs leading-5 text-[#d5b59a]">{product.description}</p>
      <div className="mt-5 flex items-center justify-between">
        <span className="rounded-full bg-[#3d180d]/50 px-4 py-2 text-sm font-black text-white">
          ${product.price}
        </span>
        <QuantityControl />
      </div>
    </Motion.article>
  );
}

function WhyCallout({ point, className, align = "left" }) {
  const Icon = point.icon;
  const isRight = align === "right";

  return (
    <Motion.div
      variants={fadeUp}
      className={`absolute z-20 hidden w-72 lg:block ${className} ${isRight ? "text-right" : "text-left"}`}
    >
      <div className={`flex items-center gap-2 text-sm font-black text-[#fff1dc] ${isRight ? "justify-end" : ""}`}>
        {!isRight ? <Icon className="h-4 w-4 text-[#d49b6b]" aria-hidden="true" /> : null}
        <span>{point.title}</span>
        {isRight ? <Icon className="h-4 w-4 text-[#d49b6b]" aria-hidden="true" /> : null}
      </div>
      <p className="mt-2 text-xs leading-5 text-[#c69a80]">{point.text}</p>
    </Motion.div>
  );
}

function WhySection({ points = whyPoints }) {
  const byTitle = Object.fromEntries(points.map((point) => [point.title, point]));

  return (
    <section id="why" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
      <Motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        className="text-center text-4xl font-medium text-[#fff3e5]"
      >
        Why it's so delicious
      </Motion.h2>

      <Motion.div
        variants={stagger}
        initial={false}
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
        className="relative mx-auto mt-16 hidden min-h-[34rem] max-w-6xl lg:block"
      >
        <WhyCallout point={byTitle["Unique Roast"]} className="left-0 top-10" />
        <WhyCallout point={byTitle["Pure Origins"]} className="left-0 top-56" />
        <WhyCallout point={byTitle["No Additives"]} className="left-0 top-[25rem]" />
        <WhyCallout point={byTitle.Freshness} align="right" className="right-0 top-10" />
        <WhyCallout point={byTitle["Eco-Glass"]} align="right" className="right-0 top-56" />
        <WhyCallout point={byTitle["Artisan Crafted"]} align="right" className="right-0 top-[25rem]" />

        <svg
          className="absolute inset-x-0 top-8 z-10 h-[28rem] w-full text-[#8b5137]"
          viewBox="0 0 1120 448"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M120 42 L418 175" stroke="currentColor" strokeDasharray="3 6" fill="none" />
          <path d="M1000 42 L700 175" stroke="currentColor" strokeDasharray="3 6" fill="none" />
          <path d="M130 225 H420" stroke="currentColor" strokeDasharray="3 6" fill="none" />
          <path d="M990 225 H700" stroke="currentColor" strokeDasharray="3 6" fill="none" />
          <path d="M120 398 L420 270" stroke="currentColor" strokeDasharray="3 6" fill="none" />
          <path d="M1000 398 L700 270" stroke="currentColor" strokeDasharray="3 6" fill="none" />
        </svg>

        <Motion.div
          variants={fadeUp}
          className="absolute left-1/2 top-14 z-20 grid h-80 w-80 -translate-x-1/2 place-items-center bg-white shadow-[0_34px_90px_rgba(19,6,2,0.3)]"
        >
          <PeanutJar compact label="Pure Gold" />
        </Motion.div>
      </Motion.div>

      <Motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.14 }}
        className="mt-12 grid gap-4 lg:hidden"
      >
        <div className="mx-auto grid h-80 w-full max-w-sm place-items-center bg-white">
          <PeanutJar compact label="Pure Gold" />
        </div>
        {points.map((point) => {
          const Icon = point.icon;

          return (
            <Motion.div
              key={point.title}
              variants={fadeUp}
              className="rounded-2xl border border-[#7e4d35] bg-[#5b2819] p-5"
            >
              <div className="flex items-center gap-2 text-sm font-black text-[#fff1dc]">
                <Icon className="h-4 w-4 text-[#d49b6b]" aria-hidden="true" />
                {point.title}
              </div>
              <p className="mt-2 text-xs leading-5 text-[#c69a80]">{point.text}</p>
            </Motion.div>
          );
        })}
      </Motion.div>
    </section>
  );
}

function ContactPanel() {
  return (
    <Motion.section
      id="contact"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12"
    >
      <div className="grid gap-8 rounded-[1.8rem] bg-[#76391f] p-7 shadow-[0_30px_90px_rgba(21,7,3,0.24)] lg:grid-cols-[1fr_1fr] lg:p-12">
        <div>
          <h2 className="text-3xl font-medium text-[#fff3e5]">Start your day right!</h2>
          <p className="mt-3 text-sm text-[#e1b18c]">
            Contact us for bulk orders or custom corporate gifts.
          </p>
          <form className="mt-8 rounded-xl border border-[#a46a49] bg-[#8b5031]/55 p-5">
            <label className="block text-[10px] font-black uppercase text-[#d1a07f]">
              Your Name
              <input
                defaultValue="Ilya"
                className="mt-2 h-10 w-full border border-[#b77955] bg-transparent px-3 text-sm text-white outline-none focus:border-[#efc49a]"
              />
            </label>
            <label className="mt-4 block text-[10px] font-black uppercase text-[#d1a07f]">
              Phone number
              <input
                defaultValue="+33 142 96 70 00"
                className="mt-2 h-10 w-full border border-[#b77955] bg-transparent px-3 text-sm text-white outline-none focus:border-[#efc49a]"
              />
            </label>
            <Motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className="mt-6 h-12 w-full rounded-lg bg-[#b47a52] text-xs font-black uppercase tracking-normal text-[#fff1dc] hover:bg-[#d09b72]"
            >
              Request a callback
            </Motion.button>
          </form>
        </div>
        <div>
          <div className="flex flex-wrap items-end gap-4">
            <strong className="text-5xl font-black text-white">4.93</strong>
            <div>
              <div className="flex gap-1 text-[#ffd25a]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="text-xs text-[#d1a07f]">Based on 5,260 reviews</p>
            </div>
          </div>
          <h3 className="mt-7 text-lg font-black text-[#fff3e5]">Why choose Yami Nut?</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Natural Ingredients", "Eco-Friendly", "High Protein", "No Palm Oil"].map((tag) => (
              <span key={tag} className="rounded-full bg-[#4a1d10] px-3 py-1 text-xs text-[#efc49a]">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-9 rounded-xl bg-[#4a1d10]/60 p-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#efc49a] text-[#4a1d10]">
                  <Bean className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <strong className="text-sm text-white">Sarah Jenkins</strong>
                  <p className="text-[10px] text-[#c99a79]">02.05.26</p>
                </div>
              </div>
              <a href="#why" className="text-xs text-[#efc49a]">See all</a>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#f2d0b8]">
              Finally found a peanut butter that doesn't separate like water and actually tastes like roasted nuts.
            </p>
            <div className="mt-3 flex gap-1 text-[#ffd25a]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Motion.section>
  );
}

export default function YamiNutLanding({
  products = nutProducts,
  flavors = heroFlavors,
  benefits: benefitItems = benefits,
  points = whyPoints,
}) {
  const [flavorIndex, setFlavorIndex] = useState(0);
  const activeFlavor = flavors[flavorIndex];

  return (
    <main className="min-h-screen bg-[#4a1d10] text-[#f9ead9]">
      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 lg:px-12">
        <Motion.h1
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center text-7xl font-light uppercase leading-none text-[#efd9c7] sm:text-8xl"
        >
          Yami
        </Motion.h1>

        <div className="relative mt-2 grid min-h-[34rem] items-end gap-8 lg:grid-cols-[0.9fr_1.3fr_0.9fr]">
          <Motion.div variants={fadeUp} initial="hidden" animate="visible" className="pb-10">
            <p className="text-[10px] font-black uppercase tracking-normal text-[#d19b72]">
              High Protein & Natural
            </p>
            <p className="mt-3 max-w-xs text-sm font-semibold leading-6 text-white">
              The best things in life are stone-ground, creamy and topped with natural oils.
            </p>
          </Motion.div>

          <Motion.div
            initial={false}
            animate={{ y: [0, -8, 0], rotate: [-3, 2, -3] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto grid h-[31rem] w-full max-w-xl place-items-center bg-white shadow-[0_40px_90px_rgba(24,7,2,0.32)]"
          >
            <PeanutJar />
            <AddCartPill />
          </Motion.div>

          <div className="flex items-center justify-start gap-4 pb-8 lg:justify-end">
            <Motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => setFlavorIndex((value) => (value - 1 + flavors.length) % flavors.length)}
              className="grid h-9 w-9 place-items-center rounded-full border border-[#d4a075] text-[#efd9c7]"
              aria-label="Previous flavor"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </Motion.button>
            <div className="min-w-28 text-center">
              <p className="text-sm font-semibold text-[#fff1dc]">{activeFlavor.name}</p>
              <p className="text-xs text-[#d1a07f]">{activeFlavor.price}$</p>
            </div>
            <Motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => setFlavorIndex((value) => (value + 1) % flavors.length)}
              className="grid h-9 w-9 place-items-center rounded-full border border-[#d4a075] text-[#efd9c7]"
              aria-label="Next flavor"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </Motion.button>
            <div className="ml-3 flex gap-3">
              {flavors.map((flavor, index) => (
                <button
                  key={flavor.name}
                  type="button"
                  onClick={() => setFlavorIndex(index)}
                  className={`h-12 w-12 rounded-lg border p-1 transition ${
                    flavorIndex === index ? "border-[#f1c18f]" : "border-[#8b5137]"
                  }`}
                  aria-label={`Choose ${flavor.name}`}
                >
                  <span
                    className="block h-full w-full rounded bg-gradient-to-br from-white/60 to-transparent"
                    style={{ backgroundColor: flavor.color }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#6c3a25] px-5 py-12 sm:px-8 lg:px-12">
        <Motion.div
          variants={stagger}
          initial={false}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3"
        >
          {benefitItems.map((benefit, index) => (
            <BenefitCard key={benefit.title} benefit={benefit} index={index} />
          ))}
        </Motion.div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
        <Motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="text-center text-4xl font-medium text-[#fff3e5]"
        >
          Our Varieties
        </Motion.h2>
        <Motion.div
          variants={stagger}
          initial={false}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </Motion.div>
      </section>

      <WhySection points={points} />
      <ContactPanel />

      <footer className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-10 text-xs text-[#c99a79] sm:px-8 lg:px-12">
        <p>Design by premium-creative</p>
        <strong className="text-lg font-medium uppercase text-[#efc49a]">Yami Nut</strong>
        <div className="flex gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#76391f]">IG</span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#76391f]">FB</span>
        </div>
      </footer>
    </main>
  );
}
