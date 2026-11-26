"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CreditCard, Layers, Headphones } from "lucide-react";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section className="relative overflow-hidden bg-[#101C32] bg-fintech-grid text-white">
      {/* Subtle ambient electric-blue glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[360px] rounded-full bg-[#2878E5]/20 blur-[100px] lg:-top-32 lg:h-[520px] lg:w-[520px] lg:blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 h-[280px] w-[280px] rounded-full bg-[#3B82F6]/10 blur-[90px] lg:-bottom-40 lg:h-[380px] lg:w-[380px] lg:blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Text & CTAs (2nd on Mobile, Left on Desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <motion.p
              {...fadeUp(0.08)}
              className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#142541] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B82F6] sm:px-3.5 sm:text-xs"
            >
              Payment Technology for Modern Businesses
            </motion.p>

            <motion.h1
              {...fadeUp(0.14)}
              className="mt-4 text-[clamp(2.125rem,8.5vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-white lg:mt-6 lg:text-[3.25rem]"
            >
              Payment Technology Built for Business.
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base lg:mt-5 lg:text-lg"
            >
              Discover professional payment terminals and POS solutions designed
              to help Canadian businesses simplify checkout and deliver better
              customer experiences.
            </motion.p>

            <motion.div
              {...fadeUp(0.26)}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-8 lg:gap-3.5"
            >
              <PrimaryButton href="/products" size="lg" className="w-full sm:w-auto">
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton
                href="/contact"
                size="lg"
                surface="dark"
                className="w-full sm:w-auto"
              >
                Contact Us
              </SecondaryButton>
            </motion.div>

            {/* Mobile-only compact value proposition strip */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-6 grid grid-cols-3 gap-2 lg:hidden"
            >
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#142541]/70 px-2.5 py-2 text-[11px] font-medium text-slate-200">
                <CreditCard className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                <span className="truncate">Tap &amp; Chip</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#142541]/70 px-2.5 py-2 text-[11px] font-medium text-slate-200">
                <Layers className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                <span className="truncate">POS Ready</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#142541]/70 px-2.5 py-2 text-[11px] font-medium text-slate-200">
                <Headphones className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                <span className="truncate">CA Support</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Terminal Visual (1st on Mobile, Right on Desktop) */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            animate={
              shouldReduceMotion
                ? false
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#142541]/70 shadow-2xl shadow-black/40">
              <motion.img
                src="/images/banners/hero-payment-terminal.webp"
                alt="Illustrative black wireless payment terminal on a dark navy studio backdrop"
                initial={shouldReduceMotion ? false : { scale: 1.06 }}
                animate={shouldReduceMotion ? false : { scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="aspect-[4/3] w-full object-cover object-right lg:aspect-[16/9] lg:object-center"
              />
              {/* Subtle electric-blue shimmer sweep on entrance */}
              {!shouldReduceMotion && (
                <motion.div
                  initial={{ x: "-100%", opacity: 0.4 }}
                  animate={{ x: "120%", opacity: 0 }}
                  transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#3B82F6]/20 to-transparent"
                  aria-hidden="true"
                />
              )}
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
