"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ product }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="glass-card group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:border-[#1565E8]/50 hover:shadow-[0_24px_55px_rgba(21,101,232,0.14)]"
    >
      <Link
        href={`/products/${product.slug}/`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#F0F7FF]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3.5 top-3.5 rounded-full border border-[#BFDFFF] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0B3D91] backdrop-blur-sm">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1565E8]">
          {product.category}
        </p>
        <h3 className="font-display mt-1.5 text-lg font-bold text-[#0A0A0A]">
          <Link
            href={`/products/${product.slug}/`}
            className="transition-colors hover:text-[#1565E8]"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5568]">
          {product.shortDescription}
        </p>

        <div className="mt-4 border-t border-[#BFDFFF]/60 pt-3 sm:mt-5 sm:pt-4">
          <Link
            href={`/products/${product.slug}/`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1565E8] transition-colors hover:text-[#0B3D91]"
          >
            <span>View Details</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
