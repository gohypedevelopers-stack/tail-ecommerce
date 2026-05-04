"use client";

import Image from "next/image";
import { useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  BadgeCheck,
  CakeSlice,
  Camera,
  Carrot,
  ChefHat,
  Clock3,
  CookingPot,
  Heart,
  PackageCheck,
  Plus,
  Quote,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
  UserRound,
  Wheat,
} from "lucide-react";
import { MiniProductCard, ProductCard } from "./Card.jsx";
import { fadeUp, GlowButton, SectionTitle, stagger, UISection } from "./UISection.jsx";

const heroSlides = [
  {
    name: "Yami original",
    price: 3,
    image: "/images/eclairs/hero-raspberry.svg",
  },
  {
    name: "Vanilla dream",
    price: 4,
    image: "/images/eclairs/vanilla.svg",
  },
  {
    name: "Mango bright",
    price: 4,
    image: "/images/eclairs/mango.svg",
  },
];

const products = [
  {
    name: "Raspberry",
    description: "Fresh raspberry cream makes this eclair a real summer treat.",
    price: 4,
    image: "/images/eclairs/raspberry.svg",
  },
  {
    name: "Raspberry - pistachio",
    description: "Raspberries combined with pistachio will give you unforgettable emotions.",
    price: 4,
    image: "/images/eclairs/pistachio.svg",
  },
  {
    name: "Mango - passion fruit",
    description: "An irreplaceable classic, appreciated for its simplicity and sophistication.",
    price: 4,
    image: "/images/eclairs/mango.svg",
  },
  {
    name: "Lemon",
    description: "An irreplaceable classic, appreciated for its simplicity and sophistication.",
    price: 6,
    image: "/images/eclairs/lemon.svg",
  },
  {
    name: "Salted caramel",
    description: "An irreplaceable classic, appreciated for its simplicity and sophistication.",
    price: 5,
    image: "/images/eclairs/caramel.svg",
  },
  {
    name: "Vanilla",
    description: "An irreplaceable classic, appreciated for its simplicity and sophistication.",
    price: 6,
    image: "/images/eclairs/vanilla.svg",
  },
  {
    name: "Classical",
    description: "An irreplaceable classic, appreciated for its simplicity and sophistication.",
    price: 3,
    image: "/images/eclairs/classic.svg",
  },
  {
    name: "Blueberry - mint",
    description: "An irreplaceable classic, appreciated for its simplicity and sophistication.",
    price: 4,
    image: "/images/eclairs/blueberry.svg",
  },
];

const perks = [
  {
    title: "Nutrition rich",
    text: "Nutrition rich delights, crafted to nourish your taste buds.",
    icon: Wheat,
  },
  {
    title: "Unique Recipe",
    text: "Savouring 100% baked items from our oven to your plate",
    icon: CookingPot,
  },
  {
    title: "100% baked",
    text: "Enjoy peace of mind with our secure packing",
    icon: Carrot,
  },
];

const reasons = [
  {
    title: "Unique Recipes",
    text: "We use only the freshest and highest quality ingredients to create unique eclairs.",
    icon: ChefHat,
    align: "left",
  },
  {
    title: "Freshness",
    text: "All of our eclairs are made to order, so you get them straight from the oven. We guarantee that they will be fresh and flavorful.",
    icon: Clock3,
    align: "right",
  },
  {
    title: "Flexible Terms",
    text: "We offer both one-time orders and long-term cooperation.",
    icon: PackageCheck,
    align: "left",
  },
  {
    title: "Delivery",
    text: "We deliver our eclairs throughout the city. We will deliver eclairs directly to your event at a time convenient for you.",
    icon: Truck,
    align: "right",
  },
  {
    title: "Diversity",
    text: "Our assortment includes many flavors of eclairs. With us, everyone will find something to their taste, or you can offer your own version for the filling.",
    icon: BadgeCheck,
    align: "left",
  },
  {
    title: "Individual Approach",
    text: "We care about our planet and do not use harmful preservatives. Our eclairs are a 100% natural product.",
    icon: UserRound,
    align: "right",
  },
];

function YamiLogo({ compact = false }) {
  return (
    <Motion.div
      animate={{ rotate: [-5, -2, -5] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className={`select-none text-center font-serif font-black uppercase leading-[.76] text-[#e3a0c5] ${
        compact ? "text-[36px]" : "text-[25px] sm:text-[32px]"
      }`}
    >
      <span className="block -rotate-12">Yami</span>
      <span className="block rotate-6">Con</span>
    </Motion.div>
  );
}

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = heroSlides[activeIndex];

  return (
    <section className="relative min-h-[640px] px-5 pb-12 pt-8 sm:min-h-[740px] sm:px-8 lg:min-h-[720px] lg:px-0">
      <div className="absolute left-5 top-8 z-30 sm:left-8 lg:left-1">
        <YamiLogo />
      </div>
      <GlowButton
        aria-label="Open cart"
        className="absolute right-5 top-9 z-30 grid h-10 w-10 place-items-center rounded-full text-[#e6a3c7] hover:bg-[#e6a3c7] hover:text-[#6f1a14] sm:right-8 lg:right-0"
      >
        <ShoppingCart className="h-5 w-5" aria-hidden="true" />
      </GlowButton>

      <Motion.div
        initial={false}
        animate={{ opacity: 1, y: [0, -4, 0] }}
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-0 top-[88px] z-0 mx-auto text-center text-[#d998c1]"
      >
        <h1 className="font-serif text-[86px] font-black uppercase leading-[.75] tracking-normal sm:text-[148px] lg:text-[214px]">
          <span className="block">Yami</span>
          <span className="block">Eclair</span>
        </h1>
      </Motion.div>

      <Motion.div
        initial={false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
        className="relative z-10 mx-auto grid h-[392px] max-w-[720px] place-items-center pt-[152px] sm:h-[490px] sm:pt-[190px] lg:h-[510px]"
      >
        <Motion.div
          animate={{ y: [0, -15, 0], rotate: [-4, -2, -4] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-[220px] w-[340px] sm:h-[310px] sm:w-[520px] lg:h-[350px] lg:w-[610px]"
        >
          <Image
            src={active.image}
            alt={active.name}
            fill
            priority
            sizes="(min-width: 1024px) 610px, (min-width: 640px) 520px, 340px"
            className="object-contain drop-shadow-[0_28px_34px_rgba(48,6,5,.26)]"
          />
        </Motion.div>

        <GlowButton className="absolute top-[258px] flex h-[58px] w-[260px] items-center justify-between rounded-full border border-white/60 bg-white/85 px-5 text-[16px] font-black text-[#6d1c16] shadow-[0_18px_38px_rgba(38,5,5,.22)] backdrop-blur-md sm:top-[330px] sm:h-[76px] sm:w-[365px] sm:px-7 sm:text-[20px]">
          Add to cart
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#711a14] text-white sm:h-12 sm:w-12">
            <Plus className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </span>
        </GlowButton>
      </Motion.div>

      <div className="relative z-20 mt-4 grid gap-7 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
        <Motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-[250px] text-[13px] font-semibold leading-[1.45] text-[#f0c2d7]"
        >
          The best things in life are warm, custard and topped with delicious cream
        </Motion.p>

        <Motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-10 text-center"
        >
          <GlowButton
            aria-label="Previous eclair"
            onClick={() =>
              setActiveIndex((value) => (value - 1 + heroSlides.length) % heroSlides.length)
            }
            className="grid h-9 w-9 place-items-center rounded-xl bg-[#d998c1] text-lg font-black text-[#711a14]"
          >
            -
          </GlowButton>
          <div className="min-w-[136px]">
            <p className="text-[16px] font-black leading-none text-white sm:text-[18px]">
              {active.name}
            </p>
            <p className="mt-1 text-[13px] font-black leading-none text-[#eec1d7]">
              {active.price}$
            </p>
          </div>
          <GlowButton
            aria-label="Next eclair"
            onClick={() => setActiveIndex((value) => (value + 1) % heroSlides.length)}
            className="grid h-9 w-9 place-items-center rounded-xl bg-[#d998c1] text-lg font-black text-[#711a14]"
          >
            +
          </GlowButton>
        </Motion.div>

        <Motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-start gap-4 lg:justify-end"
        >
          {heroSlides.map((slide, index) => (
            <MiniProductCard
              key={slide.name}
              product={slide}
              active={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </Motion.div>
      </div>
    </section>
  );
}

function PerksSection() {
  return (
    <UISection className="grid gap-8 px-5 py-8 sm:px-8 md:grid-cols-3 lg:px-0">
      {perks.map((perk, index) => {
        const Icon = perk.icon;

        return (
          <Motion.div
            key={perk.title}
            variants={fadeUp}
            className={`flex min-w-0 gap-5 text-[#dda1c6] ${
              index > 0 ? "md:border-l md:border-[#dda1c6]/55 md:pl-9" : ""
            }`}
          >
            <Icon className="h-[56px] w-[56px] shrink-0 stroke-[1.1]" aria-hidden="true" />
            <div>
              <h3 className="font-serif text-[25px] leading-none tracking-normal">
                {perk.title}
              </h3>
              <p className="mt-3 max-w-[248px] text-[11px] font-semibold leading-[1.45] text-[#f0c2d7]">
                {perk.text}
              </p>
            </div>
          </Motion.div>
        );
      })}
    </UISection>
  );
}

function MenuSection() {
  return (
    <UISection id="menu" className="px-5 py-14 sm:px-8 lg:px-0">
      <SectionTitle>Menu</SectionTitle>
      <Motion.div
        variants={stagger}
        className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {products.map((product, index) => (
          <ProductCard
            key={product.name}
            product={product}
            index={index}
            featured={index === 0}
          />
        ))}
      </Motion.div>
    </UISection>
  );
}

function DiagramCallout({ reason, className = "" }) {
  const Icon = reason.icon;
  const right = reason.align === "right";

  return (
    <Motion.div
      variants={fadeUp}
      className={`absolute hidden max-w-[302px] lg:block ${
        right ? "text-right" : "text-left"
      } ${className}`}
    >
      <div
        className={`flex items-center gap-2 text-[17px] font-black leading-none text-white ${
          right ? "justify-end" : ""
        }`}
      >
        {!right ? <Icon className="h-4 w-4 text-[#dda1c6]" aria-hidden="true" /> : null}
        <span>{reason.title}</span>
        {right ? <Icon className="h-4 w-4 text-[#dda1c6]" aria-hidden="true" /> : null}
      </div>
      <p className="mt-2 text-[10px] font-semibold leading-[1.25] text-[#f0c2d7]">
        {reason.text}
      </p>
    </Motion.div>
  );
}

function MobileReasonCard({ reason }) {
  const Icon = reason.icon;

  return (
    <Motion.article
      variants={fadeUp}
      whileHover={{ scale: 1.025, y: -4 }}
      className="rounded-[22px] bg-[#985368] p-5 text-[#f6d3e4]"
    >
      <div className="flex items-center gap-2 text-[15px] font-black text-white">
        <Icon className="h-4 w-4 text-[#dda1c6]" aria-hidden="true" />
        {reason.title}
      </div>
      <p className="mt-3 text-[11px] font-semibold leading-[1.45] text-[#f0c2d7]">
        {reason.text}
      </p>
    </Motion.article>
  );
}

function DeliciousSection() {
  return (
    <UISection className="px-5 py-14 sm:px-8 lg:px-0">
      <SectionTitle>Why is it so delicious</SectionTitle>

      <Motion.div
        variants={stagger}
        className="relative mx-auto mt-10 hidden h-[526px] max-w-[1080px] lg:block"
      >
        <DiagramCallout reason={reasons[0]} className="left-0 top-[48px] w-[294px]" />
        <DiagramCallout reason={reasons[2]} className="left-0 top-[220px] w-[302px]" />
        <DiagramCallout reason={reasons[4]} className="left-0 top-[396px] w-[330px]" />
        <DiagramCallout reason={reasons[1]} className="right-0 top-[48px] w-[310px]" />
        <DiagramCallout reason={reasons[3]} className="right-0 top-[220px] w-[300px]" />
        <DiagramCallout reason={reasons[5]} className="right-0 top-[396px] w-[315px]" />

        <svg
          className="absolute inset-x-0 top-[76px] z-0 h-[410px] w-full text-white"
          viewBox="0 0 1080 410"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 8H284L432 126" fill="none" stroke="currentColor" strokeDasharray="6 8" strokeLinecap="round" strokeWidth="3"/>
          <path d="M1080 8H810L618 92" fill="none" stroke="currentColor" strokeDasharray="6 8" strokeLinecap="round" strokeWidth="3"/>
          <path d="M0 180H330L392 200" fill="none" stroke="currentColor" strokeDasharray="6 8" strokeLinecap="round" strokeWidth="3"/>
          <path d="M1080 180H756L672 198" fill="none" stroke="currentColor" strokeDasharray="6 8" strokeLinecap="round" strokeWidth="3"/>
          <path d="M0 352H290L402 306" fill="none" stroke="currentColor" strokeDasharray="6 8" strokeLinecap="round" strokeWidth="3"/>
          <path d="M1080 352H816L636 288" fill="none" stroke="currentColor" strokeDasharray="6 8" strokeLinecap="round" strokeWidth="3"/>
          {[
            [432, 126],
            [618, 92],
            [392, 200],
            [672, 198],
            [402, 306],
            [636, 288],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="currentColor" />
          ))}
        </svg>

        <Motion.div
          variants={fadeUp}
          className="absolute left-1/2 top-[58px] z-10 grid h-[410px] w-[500px] -translate-x-1/2 place-items-center"
        >
          <Motion.div
            aria-hidden="true"
            animate={{
              borderRadius: [
                "52% 48% 62% 38% / 42% 58% 42% 58%",
                "43% 57% 44% 56% / 58% 42% 58% 42%",
                "52% 48% 62% 38% / 42% 58% 42% 58%",
              ],
              rotate: [-9, -4, -9],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute h-[340px] w-[440px] bg-[#d897c0]"
          />
          <Motion.div
            animate={{ y: [0, -12, 0], rotate: [2, 4, 2] }}
            transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-[282px] w-[520px]"
          >
            <Image
              src="/images/eclairs/cream-strawberry.svg"
              alt="Strawberry cream eclair"
              fill
              sizes="520px"
              className="object-contain"
            />
          </Motion.div>
        </Motion.div>
      </Motion.div>

      <Motion.div variants={stagger} className="mt-8 grid gap-5 lg:hidden">
        <div className="relative mx-auto grid h-[300px] w-full max-w-[520px] place-items-center">
          <div className="absolute h-[230px] w-[300px] rotate-[-8deg] rounded-[42%_58%_42%_58%/58%_42%_58%_42%] bg-[#d897c0]" />
          <Motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-[240px] w-full"
          >
            <Image
              src="/images/eclairs/cream-strawberry.svg"
              alt="Strawberry cream eclair"
              fill
              sizes="(min-width: 640px) 520px, 92vw"
              className="object-contain"
            />
          </Motion.div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => (
            <MobileReasonCard key={reason.title} reason={reason} />
          ))}
        </div>
      </Motion.div>
    </UISection>
  );
}

function ContactPanel() {
  return (
    <UISection className="px-5 py-10 sm:px-8 lg:px-0">
      <Motion.div
        variants={fadeUp}
        className="relative overflow-hidden rounded-[30px] bg-[#985368] p-6 text-white shadow-[0_30px_76px_rgba(39,5,5,.24)] sm:p-8"
      >
        <CakeSlice
          className="absolute bottom-8 right-20 hidden h-28 w-28 text-[#dda1c6]/35 stroke-[1.2] lg:block"
          aria-hidden="true"
        />
        <CookingPot
          className="absolute right-7 top-7 hidden h-28 w-28 rotate-12 text-[#dda1c6]/35 stroke-[1.2] lg:block"
          aria-hidden="true"
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1px_1fr]">
          <div>
            <h2 className="font-serif text-[27px] font-black leading-none">
              Sweet Dreams Start with Our Eclairs!
            </h2>
            <p className="mt-5 font-serif text-[18px] font-black text-[#e6a3c7]">
              Contact us to discuss all the details
            </p>
            <form className="mt-8 rounded-[22px] bg-white p-5 text-[#711a14]">
              <label className="block text-[11px] font-semibold text-[#8f5b61]">
                Your Name
                <input
                  aria-label="Your name"
                  placeholder="Ilya"
                  className="mt-2 h-8 w-full rounded-full bg-[#e7bbce] px-4 text-[12px] font-semibold text-[#711a14] outline-none transition placeholder:text-[#711a14] focus:ring-2 focus:ring-[#d998c1]"
                />
              </label>
              <label className="mt-4 block text-[11px] font-semibold text-[#8f5b61]">
                Phone number
                <span className="mt-2 flex h-8 items-center rounded-full bg-[#e7bbce] px-3 text-[12px] font-semibold text-[#711a14]">
                  <span className="mr-2 inline-flex h-5 items-center gap-1 rounded-full bg-white px-2 text-[10px]">
                    Fr +33
                  </span>
                  <input
                    aria-label="Phone number"
                    defaultValue="142 96 70 00"
                    className="min-w-0 flex-1 bg-transparent outline-none"
                  />
                </span>
              </label>
              <GlowButton className="mt-6 h-9 w-full rounded-full bg-[#d998c1] text-[11px] font-black text-[#711a14] hover:bg-[#711a14] hover:text-white">
                Order a call
              </GlowButton>
            </form>
          </div>

          <div className="hidden bg-[#dda1c6]/45 lg:block" />

          <div className="relative z-10">
            <div className="flex items-start gap-5">
              <strong className="text-[43px] font-black leading-none">4, 73</strong>
              <div>
                <div className="flex gap-1 text-[#efbdd7]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-2 text-[11px] font-semibold">Based on 4530 reviews</p>
              </div>
            </div>
            <h3 className="mt-6 text-[17px] font-black">Why choose our eclairs?</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {["delicious eclairs", "freshly baked eclairs", "bakery eclair", "best eclair"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#d998c1] px-3 py-1 text-[11px] font-black text-[#711a14]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <h3 className="text-[17px] font-black">Feedback</h3>
              <a href="#menu" className="text-[10px] font-semibold transition hover:text-[#efbdd7]">
                See all
              </a>
            </div>
            <Motion.article
              whileHover={{ scale: 1.015 }}
              className="mt-4 rounded-[18px] bg-white p-4 text-[#711a14]"
            >
              <div className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e7bbce]">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <strong className="text-[13px]">Lisa</strong>
                    <span className="text-[10px] text-[#8e6866]">21.07.25</span>
                  </div>
                  <p className="mt-1 text-[11px] font-semibold leading-[1.35] text-[#711a14]/75">
                    I recently tried an incredibly delicious eclair, and it exceeded all my
                    expectations! The dough was light and airy...
                  </p>
                  <div className="mt-2 flex gap-1 text-[#d998c1]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>
              </div>
            </Motion.article>
          </div>
        </div>
      </Motion.div>
    </UISection>
  );
}

function Footer() {
  return (
    <footer className="px-5 pb-8 pt-5 sm:px-8 lg:px-0">
      <div className="flex flex-col items-center justify-between gap-6 rounded-[24px] bg-[#80241d] px-8 py-6 text-[#e6a3c7] sm:flex-row">
        <p className="text-[11px] font-semibold">Design by softyansom</p>
        <YamiLogo compact />
        <div className="flex gap-4">
          {[Camera, Heart].map((Icon, index) => (
            <GlowButton
              key={index}
              aria-label={index === 0 ? "Open gallery" : "Save favorite"}
              className="grid h-11 w-11 place-items-center rounded-full bg-[#a5566d] text-[#e6a3c7]"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </GlowButton>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function YamiEclairLanding() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#711a14] text-[#f6d3e4]">
      <div className="mx-auto w-full max-w-[1080px]">
        <HeroSection />
        <PerksSection />
        <MenuSection />
        <DeliciousSection />
        <ContactPanel />
        <Footer />
      </div>
    </main>
  );
}
