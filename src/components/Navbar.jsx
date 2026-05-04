"use client";

import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/55 bg-white/55 shadow-[0_12px_34px_rgba(151,71,97,0.08)] backdrop-blur-2xl">
      <nav className="relative mx-auto flex h-20 w-full max-w-[100vw] items-center justify-between px-5 sm:px-8 lg:max-w-7xl lg:px-12">
        <a
          href="#home"
          className="shrink-0 text-xl font-semibold tracking-tight text-[#251818]"
          aria-label="Purely home"
        >
          Purely<span className="text-rose-500">Co</span>
        </a>

        <div className="mobileNavControls md:hidden">
          <button
            type="button"
            aria-label="Open cart"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-white/80 bg-rose-500 text-white shadow-[0_12px_30px_rgba(151,71,97,0.18)] backdrop-blur-xl"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#241717] px-1 text-[10px] font-bold leading-none text-white">
              2
            </span>
          </button>
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/80 bg-white/80 text-[#2b1b1d] shadow-[0_12px_30px_rgba(151,71,97,0.12)] backdrop-blur-xl"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative text-sm font-medium text-[#574547] transition hover:text-rose-500"
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-rose-500 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <Motion.button
            type="button"
            aria-label="Open cart"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-white/80 bg-white/75 text-[#2b1b1d] shadow-[0_12px_30px_rgba(151,71,97,0.14)] backdrop-blur-xl transition hover:text-rose-500"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="absolute right-2 top-2 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold leading-none text-white">
              2
            </span>
          </Motion.button>

          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((value) => !value)}
            className="hidden h-11 w-11 place-items-center rounded-full border border-white/80 bg-white/75 text-[#2b1b1d] shadow-[0_12px_30px_rgba(151,71,97,0.12)]"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </nav>

      {isOpen ? (
        <Motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="border-t border-white/60 bg-white/75 px-5 py-5 backdrop-blur-2xl md:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-[#574547] transition hover:bg-rose-50 hover:text-rose-500"
              >
                {item.label}
              </a>
            ))}
          </div>
        </Motion.div>
      ) : null}
    </header>
  );
}
