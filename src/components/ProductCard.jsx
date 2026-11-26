"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ product }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-sm transition-shadow duration-200 hover:border-[#2878E5]/35 hover:shadow-xl hover:shadow-[#101C32]/6"
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#F4F6FA]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-[#101C32]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2878E5]">
          {product.category}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold text-[#101C32]">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors hover:text-[#2878E5]"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#536176]">
          {product.shortDescription}
        </p>

        <div className="mt-4 border-t border-[#E5EAF1] pt-3 sm:mt-5 sm:pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#2878E5] transition-colors hover:text-[#101C32]"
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
