"use client";

import Image from "next/image";
import { memo, useState } from "react";
import { motion as Motion } from "framer-motion";
import { fadeUp, GlowButton } from "./UISection.jsx";

function QuantityControl({ value, onDecrease, onIncrease }) {
  return (
    <span className="inline-flex h-7 min-w-[52px] items-center justify-between rounded-full bg-[#e5b9cc] px-1 text-[11px] font-black text-[#702019]">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={onDecrease}
        className="grid h-5 w-5 place-items-center rounded-full leading-none transition hover:bg-white/45"
      >
        -
      </button>
      <span className="w-3 text-center">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={onIncrease}
        className="grid h-5 w-5 place-items-center rounded-full leading-none transition hover:bg-white/45"
      >
        +
      </button>
    </span>
  );
}

function ProductCardComponent({ product, featured = false, index = 0 }) {
  const [count, setCount] = useState(0);

  return (
    <Motion.article
      variants={fadeUp}
      whileHover={{ scale: 1.035, y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`group flex min-h-[342px] flex-col overflow-hidden rounded-[30px] p-5 shadow-[0_24px_54px_rgba(45,6,5,.22)] sm:min-h-[360px] ${
        featured ? "bg-[#d897c0]" : "bg-[#985368]"
      }`}
    >
      <div className="relative mx-auto h-[158px] w-full">
        <Motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 4.6 + index * 0.18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative h-full w-full"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 210px, (min-width: 640px) 42vw, 88vw"
            className="object-contain transition duration-500 group-hover:scale-110"
          />
        </Motion.div>
      </div>
      <h3 className="mt-5 text-[15px] font-black leading-tight text-white">
        {product.name}
      </h3>
      <p className="mt-2 min-h-[54px] text-[11px] font-semibold leading-[1.25] text-white/90">
        {product.description}
      </p>
      <div className="mt-auto flex items-center justify-between pt-5">
        <span className="inline-flex h-8 min-w-[66px] items-center justify-center rounded-full bg-[#e7bbce] px-4 text-[13px] font-black text-[#701f19]">
          ${product.price}
        </span>
        <QuantityControl
          value={count}
          onDecrease={() => setCount((value) => Math.max(0, value - 1))}
          onIncrease={() => setCount((value) => value + 1)}
        />
      </div>
    </Motion.article>
  );
}

export const ProductCard = memo(ProductCardComponent);

export function MiniProductCard({ product, active, onClick }) {
  return (
    <GlowButton
      onClick={onClick}
      aria-label={`Show ${product.name}`}
      className={`relative h-[74px] w-[86px] overflow-hidden rounded-2xl sm:h-[84px] sm:w-[94px] ${
        active ? "bg-[#d897c0]" : "bg-[#985368]"
      }`}
    >
      <Image
        src={product.image}
        alt=""
        fill
        sizes="94px"
        className="scale-[1.45] object-contain"
      />
    </GlowButton>
  );
}
