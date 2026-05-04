"use client";

import { motion as Motion } from "framer-motion";

export const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

export function UISection({ children, className = "", id }) {
  return (
    <Motion.section
      id={id}
      variants={stagger}
      initial={false}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      className={className}
    >
      {children}
    </Motion.section>
  );
}

export function SectionTitle({ children, className = "" }) {
  return (
    <Motion.h2
      variants={fadeUp}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
      className={`text-center font-serif text-4xl font-black leading-none text-[#d998c1] sm:text-5xl ${className}`}
    >
      {children}
    </Motion.h2>
  );
}

export function GlowButton({ children, className = "", ...props }) {
  return (
    <Motion.button
      type="button"
      whileHover={{
        scale: 1.035,
        boxShadow:
          "0 0 0 1px rgba(255,255,255,.45), 0 18px 42px rgba(217,152,193,.34)",
      }}
      whileTap={{ scale: 0.97 }}
      className={`transition duration-300 ${className}`}
      {...props}
    >
      {children}
    </Motion.button>
  );
}
