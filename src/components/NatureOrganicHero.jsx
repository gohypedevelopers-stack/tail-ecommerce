"use client";

import { motion as Motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  Play,
} from "lucide-react";

const navItems = ["Products", "AI Nutrition", "Sustainability", "Recipes"];

function NatureLogo() {
  return (
    <a
      href="#nature-home"
      className="relative inline-flex h-16 w-40 items-center justify-center text-2xl font-semibold uppercase text-white"
      aria-label="Nature home"
    >
      <span className="absolute left-0 top-0 h-16 w-16 rounded-full border border-white/80" />
      <span className="relative">Nature</span>
    </a>
  );
}

function InfoBadge({ side = "left", title, subtitle, image, className = "" }) {
  const isRight = side === "right";

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: isRight ? 0.45 : 0.35 }}
      className={`absolute z-30 hidden items-center gap-4 lg:flex ${className}`}
    >
      {!isRight ? (
        <div className="grid h-28 w-36 place-items-center rounded-lg border border-white/20 bg-white/10 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          {image}
        </div>
      ) : null}
      <div className={isRight ? "text-right" : ""}>
        <p className="text-4xl font-medium leading-tight text-white">{title}</p>
        <p className="text-3xl leading-tight text-white">{subtitle}</p>
        <span className={`mt-8 block h-1.5 w-36 rounded-full bg-white ${isRight ? "ml-auto" : ""}`} />
      </div>
      {isRight ? (
        <div className="grid h-28 w-36 place-items-center rounded-lg border border-white/20 bg-white/10 p-3 shadow-[0_18px_45px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          {image}
        </div>
      ) : null}
    </Motion.div>
  );
}

function MiniPlant({ boxed = false }) {
  return (
    <div className={`relative ${boxed ? "h-20 w-24" : "h-16 w-16"}`} aria-hidden="true">
      <div className="absolute bottom-1 left-1/2 h-4 w-20 -translate-x-1/2 rounded-[50%] bg-[#3d2d18]" />
      <span className="absolute bottom-4 left-1/2 h-12 w-1 -translate-x-1/2 rounded-full bg-[#3b7c2d]" />
      {[
        ["left-6", "top-3", "-rotate-45", "bg-[#8dcc45]"],
        ["left-11", "top-1", "rotate-45", "bg-[#a9df5c]"],
        ["left-8", "top-6", "-rotate-12", "bg-[#5aa53e]"],
        ["left-14", "top-6", "rotate-[35deg]", "bg-[#78c64f]"],
      ].map(([left, top, rotate, color], index) => (
        <span
          key={index}
          className={`absolute ${left} ${top} h-8 w-5 ${rotate} rounded-[80%_10%_80%_10%] ${color}`}
        />
      ))}
    </div>
  );
}

export default function NatureOrganicHero() {
  return (
    <main
      id="nature-home"
      className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_50%_0%,#9bbfa9_0%,#6f987f_42%,#4a806c_100%)] p-4 text-white sm:p-6 lg:p-10 xl:p-14"
    >
      <section className="relative mx-auto min-h-[720px] w-full max-w-[1540px] overflow-hidden rounded-[2.5rem] bg-white p-4 shadow-[0_36px_120px_rgba(8,48,35,0.36)] sm:rounded-[3.4rem] lg:min-h-[820px]">
        <div className="relative min-h-[688px] overflow-hidden rounded-[2rem] bg-[linear-gradient(105deg,#0b4c3a_0%,#0f674b_44%,#1e946d_100%)] sm:rounded-[2.8rem] lg:min-h-[788px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_48%,rgba(255,255,255,0.14),transparent_24%),radial-gradient(circle_at_88%_3%,rgba(248,255,224,0.22),transparent_18%)]" />
          <div className="absolute left-40 top-44 hidden text-[13rem] font-black text-white/5 lg:block">
            Eat
          </div>
          <div className="absolute right-2 top-[34%] hidden text-[13rem] font-black text-white/5 lg:block">
            Better
          </div>

          <header className="relative z-40 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
            <NatureLogo />
            <nav className="hidden items-center gap-10 text-lg text-white/90 lg:flex">
              {navItems.map((item) => (
                <a key={item} href="#nature-home" className="transition hover:text-[#f5cc1d]">
                  {item}
                </a>
              ))}
            </nav>
            <Motion.a
              href="mailto:hello@nature.test"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden h-14 items-center gap-4 rounded-full border border-white/40 px-10 text-sm font-semibold uppercase text-white transition hover:bg-white hover:text-[#0f674b] md:inline-flex"
            >
              Contact us
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Motion.a>
          </header>

          <div className="relative z-20 mx-auto grid min-h-[35rem] max-w-6xl place-items-center px-6 pb-60 pt-6 text-center sm:px-10 lg:min-h-[38rem] lg:pb-48">
            <Motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-4 text-base font-medium uppercase text-[#f3d21c]"
            >
              AI-Powered Organic Living
            </Motion.p>

            <Motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full"
            >
              <h1 className="pointer-events-none relative z-0 flex flex-col items-center justify-center gap-0 text-[4.8rem] font-black leading-[0.9] sm:text-[6.6rem] lg:flex-row lg:gap-[27rem] lg:text-[8rem] xl:text-[9.3rem]">
                <span className="text-white">Eat</span>
                <span className="text-[#f5cc1d]">Better.</span>
              </h1>

              <Motion.img
                src="/nature-produce.png"
                alt="Fresh organic vegetables with yellow tomatoes, avocado, lettuce, and greens"
                animate={{ y: [0, -18, 0], rotate: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 mx-auto -mt-12 w-[min(680px,88vw)] drop-shadow-[0_30px_46px_rgba(3,42,20,0.32)] sm:-mt-20"
              />

              <Motion.span
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-[42%] top-[48%] z-20 hidden h-14 w-14 rounded-full border border-white/70 lg:block"
              >
                <span className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
              </Motion.span>
              <Motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-[23%] top-[58%] z-20 hidden h-12 w-12 rounded-full border border-white/70 lg:block"
              >
                <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
              </Motion.span>
            </Motion.div>
          </div>

          <InfoBadge
            className="bottom-[33%] left-16"
            title="100%"
            subtitle="Organic"
            image={<MiniPlant boxed />}
          />
          <InfoBadge
            side="right"
            className="bottom-[24%] right-16"
            title="Farm to"
            subtitle="Table"
            image={<MiniPlant boxed />}
          />

          <div
            className="absolute bottom-0 left-0 z-30 h-72 w-[38%] bg-white text-[#042d22] lg:h-[23rem]"
            style={{ clipPath: "polygon(0 0, 48% 0, 100% 100%, 0% 100%)" }}
          >
            <div className="absolute bottom-16 left-10 max-w-[18rem] sm:left-16">
              <div className="mb-8 flex gap-4">
                <a
                  href="tel:+10000000000"
                  className="grid h-14 w-14 place-items-center rounded-full bg-[#f5cc1d] text-[#0f674b]"
                  aria-label="Call Nature"
                >
                  <Phone className="h-5 w-5 fill-current" aria-hidden="true" />
                </a>
                <a
                  href="#nature-home"
                  className="grid h-14 w-14 place-items-center rounded-full border border-[#0f674b]/25 text-xl font-bold text-[#0f674b]"
                  aria-label="Nature LinkedIn"
                >
                  in
                </a>
              </div>
              <div className="mb-6 h-px w-64 bg-[#0f674b]/18" />
              <p className="text-2xl font-semibold leading-tight">
                Nature helps people build healthier eating habits
              </p>
            </div>
          </div>

          <div
            className="absolute bottom-0 right-0 z-30 h-72 w-[38%] bg-white text-[#0f674b] lg:h-[23rem]"
            style={{ clipPath: "polygon(52% 0, 100% 0, 100% 100%, 0% 100%)" }}
          >
            <div className="absolute bottom-16 right-10 max-w-xs sm:right-16">
              <Motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="mb-8 inline-flex h-14 items-center gap-3 rounded-full bg-[#f5cc1d] px-6 text-sm font-bold uppercase text-[#0f674b]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white">
                  <Play className="ml-1 h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                Watch video
              </Motion.button>
              <div className="mb-6 h-px w-64 bg-[#0f674b]/18" />
              <div className="flex items-center gap-4">
                <strong className="text-6xl font-black">12M</strong>
                <p className="max-w-[10rem] text-lg leading-tight text-[#1d3f34]">
                  Healthy meals personalized
                </p>
              </div>
              <a href="#nature-home" className="mt-6 inline-block border-b-2 border-[#0f674b] text-lg font-bold uppercase">
                Explore nutrition
              </a>
            </div>
          </div>

          <div className="absolute bottom-0 left-1/2 z-20 hidden h-48 w-[42%] -translate-x-1/2 rounded-t-[2.5rem] bg-[linear-gradient(105deg,#0b4c3a_0%,#147456_100%)] lg:block" />

          <div className="absolute bottom-10 left-1/2 z-50 hidden w-full max-w-lg -translate-x-1/2 text-center lg:block">
            <p className="mb-6 text-xl text-white/85">
              Discover a new way to experience organic food.
            </p>
            <Motion.a
              href="#nature-home"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-14 items-center gap-5 rounded-full bg-white px-12 text-sm font-bold uppercase text-[#0f674b] shadow-[0_18px_45px_rgba(0,0,0,0.12)]"
            >
              Get started
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Motion.a>
          </div>

          <div className="absolute inset-x-4 bottom-4 z-40 rounded-[2rem] bg-white p-5 text-[#0f674b] shadow-[0_-16px_40px_rgba(0,0,0,0.12)] lg:hidden">
            <p className="text-lg text-[#1d3f34]">Discover a new way to experience organic food.</p>
            <a
              href="#nature-home"
              className="mt-4 inline-flex h-12 items-center gap-3 rounded-full bg-[#f5cc1d] px-6 text-sm font-bold uppercase"
            >
              Get started
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
