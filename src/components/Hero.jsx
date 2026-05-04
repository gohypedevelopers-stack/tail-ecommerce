"use client";

import { useEffect, useState } from "react";
import { motion as Motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, BadgeCheck, Leaf, Sparkles } from "lucide-react";

const heroVideo = "/WhatsApp Video 2026-05-04 at 12.47.03 AM.mp4";

function useTypewriterOnce(text, { typeSpeed = 64 } = {}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index === text.length) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setIndex((current) => Math.min(text.length, current + 1));
    }, typeSpeed);

    return () => window.clearTimeout(timeout);
  }, [index, text, typeSpeed]);

  return text.slice(0, index);
}

function TypewriterCursor({ className }) {
  return (
    <Motion.span
      aria-hidden="true"
      animate={{ opacity: [1, 0.18, 1] }}
      transition={{ duration: 0.82, repeat: Infinity, ease: "easeInOut" }}
      className={className}
    />
  );
}

export default function Hero() {
  const typedEyebrow = useTypewriterOnce("Organic pantry essentials", {
    typeSpeed: 45,
  });
  const typedTitle = useTypewriterOnce("Pure Nutrition, Crafted Daily", {
    typeSpeed: 62,
  });
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 18 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(x * 12);
    rawRotateX.set(y * -10);
  };

  const resetParallax = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <section
      id="home"
      className="relative isolate px-5 pb-20 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pb-28"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 18% 18%, rgba(255, 210, 220, 0.72), transparent 28%), radial-gradient(circle at 82% 12%, rgba(255, 244, 230, 0.9), transparent 32%), linear-gradient(135deg, #fff7f8 0%, #ffffff 45%, #ffeef3 100%)",
        }}
      />
      <div className="absolute left-8 top-28 -z-10 h-28 w-44 rotate-[-14deg] rounded-[2rem] border border-white/60 bg-white/35 shadow-[0_24px_70px_rgba(151,71,97,0.12)] backdrop-blur-2xl" />
      <div className="absolute bottom-20 right-8 -z-10 h-36 w-52 rotate-12 rounded-[2rem] border border-white/60 bg-rose-100/35 shadow-[0_24px_70px_rgba(151,71,97,0.12)] backdrop-blur-2xl" />

      <div className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-[calc(100vw_-_2.5rem)] items-center gap-12 lg:max-w-7xl lg:grid-cols-[0.92fr_1.08fr]">
        <Motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 max-w-2xl"
        >
          <div
            aria-label="Organic pantry essentials"
            className="mb-7 inline-flex min-w-[17.5rem] items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-rose-500 shadow-[0_12px_30px_rgba(151,71,97,0.1)] backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span aria-hidden="true">{typedEyebrow}</span>
            <TypewriterCursor className="h-3.5 w-px rounded-full bg-rose-500" />
          </div>

          <h1
            aria-label="Pure Nutrition, Crafted Daily"
            className="min-h-[7rem] max-w-[13ch] text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#231717] sm:min-h-[7.5rem] sm:max-w-3xl sm:text-6xl sm:leading-[0.98] lg:min-h-[9rem] lg:text-7xl"
          >
            <span aria-hidden="true">{typedTitle}</span>
            <TypewriterCursor className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.08em] rounded-full bg-rose-500" />
          </h1>
          <p className="mt-7 w-full max-w-[21rem] break-words text-base leading-8 text-[#756365] sm:max-w-xl sm:text-lg">
            Small-batch peanut butter, clean protein, and breakfast staples
            made for calm mornings, steady energy, and a pantry that feels
            quietly premium.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Motion.a
              href="#products"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-rose-500 px-7 text-sm font-semibold text-white shadow-[0_18px_48px_rgba(244,63,94,0.32)] transition hover:bg-[#241717]"
            >
              Shop Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Motion.a>
            <div className="flex min-w-0 max-w-[13rem] items-center gap-3 text-sm font-medium text-[#5f4d50]">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/70 shadow-[0_10px_24px_rgba(151,71,97,0.12)]">
                <BadgeCheck className="h-5 w-5 text-emerald-600" />
              </span>
              <span className="min-w-0 leading-5">100% natural ingredients</span>
            </div>
          </div>

          <div className="mt-10 grid w-full max-w-[21rem] grid-cols-1 gap-3 sm:max-w-xl sm:grid-cols-3">
            {[
              ["18g", "Plant protein"],
              ["0g", "Added sugar"],
              ["24h", "Fresh batches"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="min-w-0 rounded-3xl border border-white/75 bg-white/50 p-4 shadow-[0_14px_34px_rgba(151,71,97,0.1)] backdrop-blur-xl"
              >
                <strong className="text-2xl font-semibold text-[#241717]">
                  {value}
                </strong>
                <p className="mt-1 text-xs font-medium text-[#7b696b]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, scale: 0.94, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetParallax}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="perspective-dramatic relative mx-auto w-full max-w-[21rem] min-w-0 sm:max-w-[620px]"
        >
          <Motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-[2.4rem] border border-white/75 bg-white/55 p-4 shadow-[0_36px_110px_rgba(151,71,97,0.24)] backdrop-blur-2xl"
          >
            <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-white/30 via-transparent to-rose-200/25" />
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Premium peanut butter product video"
              className="relative h-[420px] w-full rounded-[2rem] bg-[#fff8f4] object-fill shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] sm:h-[540px]"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>

            <div className="absolute left-7 top-7 rounded-2xl border border-white/70 bg-white/72 px-4 py-3 shadow-[0_16px_42px_rgba(151,71,97,0.18)] backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-500">
                New batch
              </p>
              <p className="mt-1 text-sm font-semibold text-[#241717]">
                Stone-ground peanut butter
              </p>
            </div>

            <div className="absolute bottom-7 right-7 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/72 px-4 py-3 shadow-[0_16px_42px_rgba(151,71,97,0.18)] backdrop-blur-xl">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-50">
                <Leaf className="h-5 w-5 text-emerald-600" />
              </span>
              <div>
                <p className="text-xs text-[#7b696b]">Organic score</p>
                <p className="text-sm font-semibold text-[#241717]">98 / 100</p>
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}
