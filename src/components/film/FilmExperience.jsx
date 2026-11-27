"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CreditCard,
  ShieldCheck,
  Layers,
  Headphones,
  MapPin,
  Sparkles,
} from "lucide-react";
import HeroScrollSequence from "@/components/HeroScrollSequence";
import ContinuousTerminalLayer from "@/components/three/ContinuousTerminalLayer";
import PrimaryButton from "@/components/PrimaryButton";
import SecondaryButton from "@/components/SecondaryButton";
import { products } from "@/data/products";
import { industriesHome } from "@/data/solutions";
import { homeServices } from "@/data/services";

gsap.registerPlugin(ScrollTrigger);

const HOW_STEPS = [
  {
    key: "how-tap",
    step: "01",
    title: "Tap",
    screen: "Ready",
    bgImage: "/images/generated/restaurant-cafe-desktop.webp",
    description:
      "Customers tap their contactless card or wearable for fast everyday checkout.",
  },
  {
    key: "how-chip",
    step: "02",
    title: "Chip",
    screen: "Processing",
    bgImage: "/images/generated/retail-checkout-desktop.webp",
    description:
      "Insert EMV chip cards cleanly into the bottom slot with clear on-screen prompts.",
  },
  {
    key: "how-mobile",
    step: "03",
    title: "Mobile Wallet",
    screen: "Approved",
    bgImage: "/images/generated/hospitality-hotel-desktop.webp",
    description:
      "Accept modern mobile wallets with instant visual confirmation on the bright display.",
  },
  {
    key: "how-pos",
    step: "04",
    title: "POS",
    screen: "Approved",
    bgImage: "/images/generated/complete-pos-system-desktop.webp",
    description:
      "Connect payments with compatible POS workflows and built-in thermal receipt printing.",
  },
];

const SERVICE_ICONS = {
  CreditCard,
  ShieldCheck,
  Layers,
  Headphones,
};

export default function FilmExperience() {
  const [heroFirstFrameReady, setHeroFirstFrameReady] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);
  const [sceneKey, setSceneKey] = useState("handoff");
  const [activeHowIdx, setActiveHowIdx] = useState(0);

  const rootRef = useRef(null);
  const productsTrackRef = useRef(null);
  const productsSectionRef = useRef(null);
  const svgLineRef = useRef(null);

  const handleFirstFrameReady = useCallback(() => {
    setHeroFirstFrameReady(true);
  }, []);

  const handleProgressChange = useCallback((p) => {
    setHeroProgress(p);
    if (p >= 0.9) {
      setSceneKey("handoff");
    }
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Track active scene for the continuous 3D terminal
      const sections = [
        { id: "#scene-intro", key: "intro" },
        { id: "#scene-how", key: "how-tap" },
        { id: "#scene-products", key: "products" },
        { id: "#scene-industries", key: "industries" },
        { id: "#scene-services", key: "services" },
        { id: "#scene-why", key: "why" },
        { id: "#scene-canada", key: "canada" },
        { id: "#scene-cta", key: "cta" },
        { id: "footer", key: "footer" },
      ];

      sections.forEach(({ id, key }) => {
        const el = document.querySelector(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setSceneKey(key),
          onEnterBack: () => setSceneKey(key),
        });
      });

      // 1. Word-by-word reveal in Intro to SimpleTech
      gsap.from(".intro-word", {
        opacity: 0.15,
        y: 16,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#scene-intro",
          start: "top 75%",
          end: "center 50%",
          scrub: 0.4,
        },
      });

      // 2. Pinned How It Works steps
      ScrollTrigger.create({
        trigger: "#scene-how",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const idx = Math.min(3, Math.floor(self.progress * 4));
          setActiveHowIdx(idx);
          setSceneKey(HOW_STEPS[idx].key);
        },
      });

      // 3. Horizontal 3D Products Carousel driven by vertical scroll (Desktop & Mobile)
      if (productsTrackRef.current && productsSectionRef.current) {
        const track = productsTrackRef.current;
        const pad = window.innerWidth < 768 ? 40 : 160;
        const dist = Math.max(0, track.scrollWidth - window.innerWidth + pad);
        if (dist > 0) {
          gsap.to(track, {
            x: -dist,
            ease: "none",
            scrollTrigger: {
              trigger: productsSectionRef.current,
              start: "top top",
              end: () => `+=${dist}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        }
      }

      // 4. Industries circular wipe reveals (Desktop & Mobile)
      gsap.utils.toArray(".industry-wipe").forEach((el) => {
        gsap.fromTo(
          el,
          {
            clipPath: "circle(16% at 50% 35%)",
            webkitClipPath: "circle(16% at 50% 35%)",
          },
          {
            clipPath: "circle(110% at 50% 50%)",
            webkitClipPath: "circle(110% at 50% 50%)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "top 32%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Ensure all ScrollTriggers below pinned sections recalculate offsets on mobile & desktop
      ScrollTrigger.refresh();

      // 5. Services drawn blue SVG line
      if (svgLineRef.current) {
        const len = svgLineRef.current.getTotalLength();
        gsap.set(svgLineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(svgLineRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#scene-services",
            start: "top 70%",
            end: "bottom 65%",
            scrub: 0.5,
          },
        });
      }

      // 6. Why SimpleTech mask-reveal headings
      gsap.utils.toArray(".mask-reveal").forEach((el) => {
        gsap.from(el, {
          yPercent: 40,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        });
      });

      // 7. Canada parallax image
      gsap.to(".canada-parallax", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: "#scene-canada",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const show3DTerminal = heroProgress >= 0.82;
  const introWords = "Payment technology designed for Canadian commerce.".split(" ");

  return (
    <div ref={rootRef} className="relative bg-[#FFFFFF] text-[#0A0A0A]">
      {/* PERSISTENT 3D TERMINAL FILM LAYER */}
      <ContinuousTerminalLayer visible={show3DTerminal} sceneKey={sceneKey} />

      {/* SCENE 2: HERO SCROLL SEQUENCE */}
      <HeroScrollSequence
        onProgressChange={handleProgressChange}
      />

      {/* SCENE 3.1: INTRO TO SIMPLETECH */}
      <section
        id="scene-intro"
        className="relative z-20 flex min-h-[85svh] items-center bg-gradient-to-b from-[#FFFFFF] to-[#F0F7FF] py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]">
              SimpleTech Payments
            </p>
            <h2 className="font-display mt-4 text-[clamp(2rem,6vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-[#0A0A0A]">
              {introWords.map((word, i) => (
                <span key={`${word}-${i}`} className="intro-word mr-3 inline-block">
                  {word}
                </span>
              ))}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#4A5568] sm:text-lg">
              From portable wireless terminals to complete point-of-sale setups,
              we help businesses across Canada deliver fast, dependable checkout
              experiences.
            </p>
          </div>
        </div>
      </section>

      {/* SCENE 3.2: HOW IT WORKS (PINNED WITH FULL-BLEED BACKGROUND IMAGES) */}
      <section
        id="scene-how"
        className="relative z-20 h-[280svh] bg-[#F0F7FF] lg:h-[340svh]"
      >
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          {/* Cross-fading Background Images for Tap / Chip / Mobile Wallet / POS */}
          {HOW_STEPS.map((st, idx) => (
            <img
              key={st.key}
              src={st.bgImage}
              alt={`${st.title} payment environment`}
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                activeHowIdx === idx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          {/* Subtle light tint without blur so background photos stay sharp and clearly visible */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFFFFF]/25 via-transparent to-[#F0F7FF]/35"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5" />
              <div className="lg:col-span-7">
                <div className="glass-card p-6 sm:p-10">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]">
                      How It Works
                    </p>
                    <span className="rounded-full bg-[#F0F7FF] px-3 py-1 text-[11px] font-medium text-[#0B3D91]">
                      Illustrative
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-4 gap-2">
                    {HOW_STEPS.map((st, idx) => (
                      <button
                        key={st.key}
                        type="button"
                        onClick={() => {
                          setActiveHowIdx(idx);
                          setSceneKey(st.key);
                        }}
                        className={`min-h-[44px] rounded-2xl px-2 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          activeHowIdx === idx
                            ? "bg-[#1565E8] text-white shadow-[0_8px_20px_rgba(21,101,232,0.28)]"
                            : "bg-[#F0F7FF] text-[#0A0A0A] hover:bg-[#BFDFFF]/50"
                        }`}
                      >
                        {st.title}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8">
                    <span className="text-xs font-bold text-[#1565E8]">
                      STEP {HOW_STEPS[activeHowIdx].step} — SCREEN: {HOW_STEPS[activeHowIdx].screen.toUpperCase()}
                    </span>
                    <h3 className="font-display mt-2 text-3xl font-bold text-[#0A0A0A] sm:text-4xl">
                      {HOW_STEPS[activeHowIdx].title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#4A5568]">
                      {HOW_STEPS[activeHowIdx].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 3.3: PRODUCTS HORIZONTAL CAROUSEL */}
      <section
        id="scene-products"
        ref={productsSectionRef}
        className="relative z-20 overflow-hidden bg-[#FFFFFF] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]">
                Hardware &amp; POS
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
                Built for Every Counter.
              </h2>
            </div>
            <Link
              href="/products/"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1565E8] hover:text-[#0B3D91]"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          ref={productsTrackRef}
          className="mt-10 flex gap-5 px-5 pb-6 lg:mt-14 lg:gap-6 lg:px-16"
        >
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}/`}
              className="glass-card group flex w-[82vw] max-w-[360px] shrink-0 snap-start flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-2 lg:w-[360px]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F0F7FF]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  width={1200}
                  height={896}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1565E8]">
                  {product.category}
                </p>
                <h3 className="font-display mt-1.5 text-xl font-bold text-[#0A0A0A]">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5568]">
                  {product.shortDescription}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1565E8]">
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SCENE 3.4: INDUSTRIES WITH CIRCULAR WIPE */}
      <section id="scene-industries" className="relative z-20 bg-[#F0F7FF] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]">
              Industries
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
              Tailored to Your Environment.
            </h2>
          </div>

          <div className="mt-12 space-y-10">
            {industriesHome.map((ind) => (
              <div
                key={ind.id}
                style={{ willChange: "clip-path" }}
                className="industry-wipe relative overflow-hidden rounded-3xl border border-[#BFDFFF] bg-white shadow-[0_20px_50px_rgba(21,101,232,0.08)]"
              >
                <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                  <div className="aspect-[16/10] overflow-hidden lg:col-span-7">
                    <img
                      src={ind.image}
                      alt={ind.title}
                      loading="lazy"
                      width={1376}
                      height={768}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="scrim-white p-6 sm:p-10 lg:col-span-5">
                    <h3 className="font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
                      {ind.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#4A5568]">
                      {ind.description}
                    </p>
                    <div className="mt-6">
                      <PrimaryButton href={ind.href} size="md">
                        <span>Explore Solutions</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </PrimaryButton>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 3.5: SERVICES ORBIT + DRAWN BLUE LINE */}
      <section id="scene-services" className="relative z-20 overflow-hidden bg-[#FFFFFF] py-20 lg:py-28">
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          viewBox="0 0 1200 700"
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={svgLineRef}
            d="M150 180 C 400 80, 800 80, 1050 180 C 1120 350, 1120 480, 950 560 C 650 640, 350 640, 180 520 Z"
            stroke="#1565E8"
            strokeWidth="2.5"
            strokeOpacity="0.35"
          />
        </svg>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]">
              Merchant Services
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
              Everything Your Business Needs.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((srv) => {
              const Icon = SERVICE_ICONS[srv.iconName] || CreditCard;
              return (
                <div key={srv.id} className="glass-card p-6 sm:p-7">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0F7FF] text-[#1565E8]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold text-[#0A0A0A]">
                    {srv.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568]">
                    {srv.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCENE 3.6: WHY SIMPLETECH (EXPLODED VIEW + MASK REVEALS) */}
      <section
        id="scene-why"
        className="relative z-20 flex min-h-[90svh] items-center bg-gradient-to-b from-[#F0F7FF] to-[#FFFFFF] py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]">
              Why SimpleTech
            </p>
            <div className="overflow-hidden">
              <h2 className="mask-reveal font-display mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
                Engineered for Clarity.
              </h2>
            </div>
            <div className="mt-8 space-y-5">
              {[
                "Ergonomic silver-and-navy hardware built for daily counter and tableside use.",
                "Bright touchscreen prompts that keep checkout lines moving.",
                "Practical merchant onboarding and direct Canadian support.",
              ].map((line) => (
                <div key={line} className="glass-card p-5">
                  <p className="text-sm font-medium leading-relaxed text-[#0A0A0A] sm:text-base">
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 3.7: CANADA PARALLAX */}
      <section
        id="scene-canada"
        className="relative z-20 overflow-hidden bg-[#F0F7FF] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDFFF] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1565E8]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Canadian Market</span>
              </div>
              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
                Supporting Businesses Across Canada.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5568] sm:text-lg">
                Payment technology and business solutions designed for the needs
                of Canadian merchants.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#BFDFFF] bg-white shadow-[0_20px_50px_rgba(21,101,232,0.1)] lg:col-span-6">
              <img
                src="/images/banners/canada-business.webp"
                alt="Illustrative modern Canadian commercial street"
                loading="lazy"
                width={1376}
                height={768}
                className="canada-parallax aspect-[16/10] w-full scale-110 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 3.8: FINAL CTA */}
      <section
        id="scene-cta"
        className="relative z-20 flex min-h-[75svh] items-center bg-gradient-to-b from-[#FFFFFF] via-[#F0F7FF] to-[#F0F7FF] py-20"
      >
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
          <div className="scrim-white rounded-3xl border border-[#BFDFFF] p-8 shadow-[0_24px_60px_rgba(21,101,232,0.12)] sm:p-12">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F7FF] text-[#1565E8]">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
              Ready to Simplify Your Payments?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5568] sm:text-lg">
              Connect with SimpleTech Payments to explore the right payment
              solutions for your business.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <PrimaryButton href="/contact/" size="lg" className="w-full sm:w-auto">
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton href="/products/" size="lg" className="w-full sm:w-auto">
                Explore Products
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
