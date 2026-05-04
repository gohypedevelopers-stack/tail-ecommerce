"use client";

import { motion as Motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Sparkles } from "lucide-react";

const jars = [
  {
    name: "Organic Peanut Butter",
    label: "Classic",
    price: "$18.00",
    color: "#214c37",
    lid: "#f4728f",
    panel: "bg-rose-50",
    image: "/fisrt.png",
  },
  {
    name: "Organic Chocolate Spread",
    label: "Safe Sosa",
    price: "$24.00",
    color: "#6b3a2e",
    lid: "#f43f5e",
    panel: "bg-[#fff0ea]",
    image: "/second.png",
  },
  {
    name: "Natural Peanut Crunch",
    label: "Crunch",
    price: "$25.72",
    color: "#348357",
    lid: "#f9a8bd",
    panel: "bg-emerald-50",
    image: "/thrree.png",
  },
];

const publicImages = [
  {
    src: "/fisrt.png",
    title: "Premium Jar",
    caption: "Crafted pack shot",
    tone: "from-[#171717] to-[#33231d]",
  },
  {
    src: "/second.png",
    title: "Butter Toast",
    caption: "Breakfast layer",
    tone: "from-[#fff7e8] to-[#ffe0aa]",
  },
  {
    src: "/thrree.png",
    title: "Pure Crunch",
    caption: "Natural pantry card",
    tone: "from-emerald-50 to-white",
  },
  {
    src: "/for.png",
    title: "Honest Batch",
    caption: "Small-batch visual",
    tone: "from-rose-50 to-white",
  },
  {
    src: "/five.png",
    title: "Deep Flavor",
    caption: "Slow roasted profile",
    tone: "from-[#fff2d6] to-white",
  },
  {
    src: "/six.png",
    title: "Pantry Icon",
    caption: "Clean product card",
    tone: "from-[#f4fff1] to-white",
  },
  {
    src: "/seven.png",
    title: "Taste Ritual",
    caption: "Daily spread moment",
    tone: "from-[#fff0f4] to-white",
  },
  {
    src: "/eight.png",
    title: "Peanut Shine",
    caption: "Signature finish",
    tone: "from-[#241717] to-[#4b2a24]",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const imageCard = {
  hidden: { opacity: 0, y: 30, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
};

function ActionButton({ children, className = "" }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-5 text-xs font-black uppercase transition ${className}`}
    >
      {children}
    </button>
  );
}

function AnimatedImageCard({ image, index = 0, featured = false }) {
  return (
    <Motion.article
      variants={imageCard}
      whileHover={{ y: -10, scale: 1.025 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className={`group relative overflow-hidden rounded-[1.15rem] border border-white/80 bg-gradient-to-br ${image.tone} p-3 shadow-[0_18px_46px_rgba(151,71,97,0.12)]`}
    >
      <Motion.div
        aria-hidden="true"
        className="absolute -inset-10 bg-[radial-gradient(circle_at_30%_18%,rgba(255,255,255,0.7),transparent_30%)] opacity-0 transition duration-500 group-hover:opacity-100"
      />
      <div
        className={`relative overflow-hidden rounded-[0.9rem] bg-white/70 ${
          featured ? "h-72" : "h-48"
        }`}
      >
        <Motion.img
          src={image.src}
          alt={image.title}
          loading="lazy"
          animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
          transition={{
            duration: 5.5 + index * 0.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#241717]/28 via-transparent to-white/0 opacity-70" />
      </div>
      <div className="relative mt-4 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h4 className="text-base font-black uppercase leading-tight text-[#39231d]">
            {image.title}
          </h4>
          <p className="mt-1 text-xs font-semibold text-[#7a6258]">
            {image.caption}
          </p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose-500 text-white shadow-[0_12px_28px_rgba(244,63,94,0.24)] transition group-hover:bg-[#241717]">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Motion.article>
  );
}

function PeanutJar({ jar, compact = false, className = "" }) {
  return (
    <Motion.div
      variants={fadeUp}
      whileHover={{ y: -6, scale: 1.025 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className={`relative mx-auto ${compact ? "h-28 w-20" : "h-60 w-40 sm:h-64 sm:w-44"} ${className}`}
    >
      <div
        className="absolute left-1/2 top-0 h-7 w-[78%] -translate-x-1/2 rounded-t-xl shadow-[inset_0_-8px_12px_rgba(52,31,28,0.14)]"
        style={{ background: jar.lid }}
      />
      <div className="absolute left-1/2 top-6 h-[84%] w-full -translate-x-1/2 overflow-hidden rounded-[1rem_1rem_1.6rem_1.6rem] border border-black/5 bg-[#f7e2a8] shadow-[0_26px_54px_rgba(151,71,97,0.18)]">
        <div
          className="absolute inset-x-4 top-8 rounded-xl px-3 py-5 text-center text-white shadow-[inset_0_-18px_30px_rgba(0,0,0,0.16)]"
          style={{ background: jar.color }}
        >
          <p className={`${compact ? "text-[9px]" : "text-xs"} font-black uppercase`}>
            PurelyCo
          </p>
          <p className={`${compact ? "text-[11px]" : "text-xl"} mt-1 font-black uppercase leading-none`}>
            Peanut
          </p>
          <p className={`${compact ? "text-[11px]" : "text-xl"} font-black uppercase leading-none`}>
            Butter
          </p>
          <p className="mt-2 text-[9px] font-black uppercase text-white/75">
            {jar.label}
          </p>
        </div>
        <div className="absolute inset-x-8 bottom-9 h-9 rounded-full bg-[#c98242] shadow-[inset_0_-10px_14px_rgba(74,38,19,0.18)]" />
        <span className="absolute bottom-6 left-8 h-3 w-3 rounded-full bg-[#ebc66a]" />
        <span className="absolute bottom-7 right-10 h-2 w-2 rounded-full bg-[#ebc66a]" />
      </div>
    </Motion.div>
  );
}

function GourmetToast() {
  return (
    <div className="relative mx-auto grid h-64 w-full max-w-sm place-items-center overflow-hidden rounded-[1.35rem] bg-[radial-gradient(circle_at_50%_42%,#8b4b26_0%,#4b2319_56%,#24120e_100%)] shadow-[0_24px_60px_rgba(151,71,97,0.2)]">
      <Motion.div
        animate={{ scale: [1, 1.018, 1] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-44 w-40 rounded-[3rem_3rem_1rem_1rem] bg-[#f9c35b] shadow-[inset_0_-18px_28px_rgba(114,53,23,0.25),0_20px_42px_rgba(0,0,0,0.22)]"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className="absolute rounded-[2rem_2rem_0.7rem_0.7rem] border-4 border-[#6f331d]"
            style={{
              inset: `${18 + index * 13}px`,
              opacity: 0.25 + index * 0.12,
            }}
          />
        ))}
      </Motion.div>
      <p className="absolute bottom-5 text-sm font-black uppercase text-[#f7e5ca]">
        Gourmet work
      </p>
    </div>
  );
}

function FeatureTile({ title, tone, children }) {
  return (
    <Motion.article
      variants={fadeUp}
      whileHover={{ y: -8, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className={`min-h-48 overflow-hidden rounded-[1.1rem] p-5 shadow-[0_18px_42px_rgba(151,71,97,0.1)] ${tone}`}
    >
      <h4 className="text-xl font-black uppercase leading-tight">{title}</h4>
      <div className="mt-4">{children}</div>
    </Motion.article>
  );
}

export default function PeanutLandingSection() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-20 sm:px-8 lg:px-12">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_8%,rgba(255,214,127,0.28),transparent_28%),radial-gradient(circle_at_86%_18%,rgba(244,63,94,0.14),transparent_31%),linear-gradient(135deg,#fff7f8_0%,#fffdf8_45%,#fff0f4_100%)]" />

      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-12 max-w-3xl text-center"
      >
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-rose-500 shadow-[0_12px_32px_rgba(151,71,97,0.12)] backdrop-blur-xl">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Peanut butter showcase
        </div>
        <h2 className="text-3xl font-semibold leading-tight text-[#241717] sm:text-5xl">
          Crafted for conscious flavor.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#756365] sm:text-base">
          A center-page product story inspired by your reference, without adding
          a new navbar or changing the existing website theme.
        </p>
      </Motion.div>

      <Motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/80 bg-[#fbf5ed] p-5 shadow-[0_34px_110px_rgba(151,71,97,0.15)] sm:p-8 lg:p-10"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_0.82fr] lg:items-center">
          <Motion.div variants={fadeUp}>
            <h3 className="max-w-2xl text-5xl font-black uppercase leading-[0.92] text-[#39231d] sm:text-6xl lg:text-7xl">
              Crafted for Conscious
            </h3>
            <p className="mt-6 max-w-md text-sm font-semibold leading-7 text-[#5c463d]">
              Crafted with care, every spoonful delivers pure ingredients,
              simple pleasures, and quiet luxury.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ActionButton className="bg-rose-500 text-white shadow-[0_14px_28px_rgba(244,63,94,0.22)] hover:bg-[#241717]">
                Explore now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
            </div>
            <div className="mt-10">
              <p className="text-sm font-black uppercase">Our core products</p>
              <div className="mt-4 flex gap-3">
                {jars.map((jar) => (
                  <span
                    key={jar.name}
                    className="grid h-12 w-12 place-items-center rounded-lg border border-[#39231d]/15 bg-[#241717] shadow-[0_12px_24px_rgba(151,71,97,0.14)]"
                  >
                    <span
                      className="h-7 w-5 rounded-sm"
                      style={{ background: jar.color }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </Motion.div>

          <Motion.div
            variants={fadeUp}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 170, damping: 20 }}
            className="relative rounded-[1.2rem] bg-white p-6 shadow-[0_34px_90px_rgba(151,71,97,0.16)]"
          >
            <PeanutJar jar={jars[0]} />
            <div className="absolute right-5 top-8 w-36 rounded-xl bg-[#ffe08b] p-4 shadow-[0_18px_42px_rgba(174,112,42,0.18)]">
              <p className="text-sm font-black uppercase leading-tight">
                Mornings taste better
              </p>
              <p className="mt-2 text-[10px] font-bold text-[#735142]">
                Devotion to purity and simplicity.
              </p>
              <span className="mt-3 grid h-12 w-12 place-items-center rounded-full bg-[#5d4f32] text-xs font-black text-white">
                $23.99
              </span>
            </div>
          </Motion.div>
        </div>

        <Motion.div variants={fadeUp} className="my-12 border-t border-[#eadfd3]" />

        <Motion.div variants={fadeUp}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-3xl font-black uppercase leading-tight sm:text-4xl">
              Clean ingredients deep flavor
            </h3>
            <div className="flex gap-8 rounded-xl bg-white px-6 py-4 shadow-[0_14px_30px_rgba(151,71,97,0.08)]">
              <div>
                <p className="text-xl font-black">30ML</p>
                <p className="text-[10px] font-black uppercase">Peanut butter</p>
              </div>
              <div>
                <p className="text-xl font-black">19G</p>
                <p className="text-[10px] font-black uppercase">Solid protein</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <FeatureTile title="A purist pantry essential" tone="bg-[#ffe08b] text-[#39231d]">
              <Motion.img
                src="/fisrt.png"
                alt="Premium peanut butter jar"
                loading="lazy"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto h-36 w-36 rounded-2xl object-cover shadow-[0_18px_36px_rgba(57,35,29,0.18)]"
              />
            </FeatureTile>
            <FeatureTile title="Sustainably harvested" tone="bg-[#244623] text-white">
              <Motion.img
                src="/for.png"
                alt="Harvested peanut butter product"
                loading="lazy"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto h-36 w-36 rounded-2xl object-cover shadow-[0_18px_36px_rgba(0,0,0,0.18)]"
              />
            </FeatureTile>
            <FeatureTile title="A purist breakfast with butter" tone="bg-rose-50 text-[#39231d]">
              <Motion.img
                src="/second.png"
                alt="Peanut butter toast sandwich"
                loading="lazy"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto h-36 w-36 rounded-2xl object-cover shadow-[0_18px_36px_rgba(151,71,97,0.14)]"
              />
            </FeatureTile>
          </div>
        </Motion.div>

        <Motion.div variants={fadeUp} className="py-14 text-center">
          <h3 className="text-4xl font-black uppercase leading-[0.95] sm:text-6xl">
            Crafted <span className="text-rose-500">with</span> simplicity
            <br />
            celebrated in flavor
          </h3>
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.28fr_0.44fr_0.28fr] lg:items-center">
            <p className="text-left text-xs font-semibold leading-6 text-[#5c463d]">
              More than a spread, this is a daily ritual in a jar: slow-roasted,
              stone-ground, and crafted with calm.
            </p>
            <GourmetToast />
            <p className="text-left text-sm font-black uppercase leading-6">
              Ingredients you can recognize. Taste you will not forget.
            </p>
          </div>
        </Motion.div>

        <Motion.div variants={fadeUp}>
          <h3 className="mb-5 text-lg font-black uppercase">
            Our signature range
          </h3>
          <Motion.div
            variants={stagger}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {publicImages.map((image, index) => (
              <AnimatedImageCard
                key={image.src}
                image={image}
                index={index}
              />
            ))}
          </Motion.div>
        </Motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.46fr_0.54fr] lg:items-center">
          <Motion.div variants={fadeUp}>
            <h3 className="text-3xl font-black uppercase leading-tight">
              Honest ingredients elevated flavor
            </h3>
            <div className="mt-5 grid gap-3">
              {jars.map((jar) => (
                <div
                  key={jar.name}
                  className="rounded-xl bg-white/85 p-3 shadow-[0_10px_24px_rgba(151,71,97,0.07)]"
                >
                  <p className="text-xs font-black uppercase">{jar.name}</p>
                  <p className="text-[10px] font-semibold text-[#836b5f]">
                    Carefully selected, roasted slow
                  </p>
                </div>
              ))}
            </div>
          </Motion.div>
          <Motion.div
            variants={fadeUp}
            className="rounded-[1.4rem] bg-[#fff7d8] p-6 shadow-[0_24px_58px_rgba(151,71,97,0.12)]"
          >
            <AnimatedImageCard image={publicImages[5]} index={5} featured />
            <p className="mx-auto mt-4 max-w-xs text-center text-xs font-black uppercase leading-5">
              A promise to use real, carefully selected ingredients.
            </p>
            <ActionButton className="mx-auto mt-4 bg-rose-500 text-white">
              Explore
            </ActionButton>
          </Motion.div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.34fr_0.66fr]">
          <Motion.div
            variants={fadeUp}
            className="flex min-h-60 items-center justify-center rounded-[1.2rem] bg-[#295924] p-5 text-white shadow-[0_22px_55px_rgba(151,71,97,0.13)]"
          >
            <p className="-rotate-90 whitespace-nowrap text-xl font-black uppercase">
              Zero tricks
            </p>
          </Motion.div>
          <Motion.div
            variants={fadeUp}
            className="grid gap-5 rounded-[1.2rem] bg-[#ffe584] p-6 shadow-[0_22px_55px_rgba(151,71,97,0.13)] md:grid-cols-[1fr_0.72fr]"
          >
            <div>
              <h3 className="text-3xl font-black uppercase leading-tight">
                Fuel with real feel the difference naturally
              </h3>
              <p className="mt-4 inline-flex items-center gap-1 border-b border-[#39231d] text-xs font-black uppercase">
                Taste the craft
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
              <div className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_10px_24px_rgba(151,71,97,0.08)]">
                <BadgeCheck className="h-5 w-5 text-[#295924]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-black uppercase">Healthy & pure</p>
                  <p className="text-[10px] font-semibold">Organic peanut and more</p>
                </div>
              </div>
            </div>
            <div className="relative min-h-44 overflow-hidden rounded-xl bg-white/60">
              <Motion.img
                src="/seven.png"
                alt="Animated peanut butter flavor card"
                loading="lazy"
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="h-full min-h-44 w-full object-cover"
              />
            </div>
          </Motion.div>
        </div>

        <Motion.div variants={fadeUp} className="pt-14">
          <h3 className="text-4xl font-black uppercase leading-none sm:text-6xl">
            Let the peanut shine
          </h3>
          <div className="mt-8 grid gap-6 md:grid-cols-[0.32fr_0.34fr_0.34fr] md:items-center">
            <div className="rounded-xl bg-[#241717] p-5">
              <Motion.img
                src="/five.png"
                alt="Peanut butter product card"
                loading="lazy"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-40 w-full rounded-lg object-cover"
              />
            </div>
            <div>
              <p className="text-xl font-black uppercase leading-tight">
                Indulge for less up to 30g protein
              </p>
              <ActionButton className="mt-5 bg-rose-500 text-white">
                Shop now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
            </div>
            <div className="relative min-h-52 overflow-hidden rounded-xl bg-[#241717] p-5">
              <Motion.img
                src="/eight.png"
                alt="Peanut shine card"
                loading="lazy"
                animate={{ scale: [1, 1.035, 1] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#241717]/20" />
            </div>
          </div>
        </Motion.div>
      </Motion.div>
    </section>
  );
}
