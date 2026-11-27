"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import frameManifest from "@/data/frameManifest.json";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";

gsap.registerPlugin(ScrollTrigger);

const HERO_BEATS = [
  {
    start: 0,
    end: 0.2,
    title: "Payments, made simple.",
    subtitle: "Terminals and POS for Canadian businesses.",
  },
  {
    start: 0.2,
    end: 0.4,
    title: "Tap. Chip. Swipe.",
    subtitle: "Take payments the way customers pay.",
  },
  {
    start: 0.4,
    end: 0.6,
    title: "Done in a moment.",
    subtitle: "Clear prompts and receipts at the counter.",
  },
  {
    start: 0.6,
    end: 0.8,
    title: "Designed for clarity.",
    subtitle: "Bright touchscreen and built-in receipt printer in one compact device.",
  },
  {
    start: 0.8,
    end: 1.01,
    title: "Built for your business.",
    subtitle: "Explore payment hardware and merchant solutions across Canada.",
    hasCta: true,
  },
];

export default function HeroScrollSequence({ onFirstFrameReady, onProgressChange }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const loadedMaskRef = useRef([]);
  const currentFrameRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(isReduced);

    const isMobile = window.innerWidth < 768;
    const frameUrls = isMobile ? frameManifest.mobile : frameManifest.desktop;
    const total = frameUrls.length;
    if (total === 0) {
      onFirstFrameReady?.();
      return;
    }

    imagesRef.current = new Array(total);
    loadedMaskRef.current = new Array(total).fill(false);

    const findNearestLoaded = (targetIdx) => {
      if (loadedMaskRef.current[targetIdx]) return imagesRef.current[targetIdx];
      for (let offset = 1; offset < total; offset++) {
        if (targetIdx - offset >= 0 && loadedMaskRef.current[targetIdx - offset]) {
          return imagesRef.current[targetIdx - offset];
        }
        if (targetIdx + offset < total && loadedMaskRef.current[targetIdx + offset]) {
          return imagesRef.current[targetIdx + offset];
        }
      }
      return null;
    };

    const drawFrame = (idx) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (cw === 0 || ch === 0) return;

      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Matching light background so frames blend seamlessly at every viewport size
      const bgGrad = ctx.createLinearGradient(0, 0, cw, ch);
      bgGrad.addColorStop(0, "#ECEBE7");
      bgGrad.addColorStop(0.5, "#EEF2F6");
      bgGrad.addColorStop(1, "#DAE7F2");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cw, ch);

      const img = findNearestLoaded(idx);
      if (!img) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = cw / ch;

      // Responsive scaling: cap upscale on large screens so low-res frames stay crisp
      // and use contain on portrait/mobile so the terminal is never cropped.
      let dw, dh, dx, dy;
      if (isMobile || canvasAspect < 1) {
        if (canvasAspect > imgAspect) {
          dh = ch * 0.88;
          dw = dh * imgAspect;
        } else {
          dw = cw * 0.96;
          dh = dw / imgAspect;
        }
      } else {
        const maxScaleW = Math.min(cw, img.naturalWidth * 2.1);
        const maxScaleH = Math.min(ch, img.naturalHeight * 2.1);
        if (maxScaleW / maxScaleH > imgAspect) {
          dh = maxScaleH;
          dw = dh * imgAspect;
        } else {
          dw = maxScaleW;
          dh = dw / imgAspect;
        }
      }
      dx = (cw - dw) / 2;
      dy = (ch - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    // Preload frame 1, then every 8th, then the rest
    let cancelled = false;
    const loadFrame = (i) =>
      new Promise((resolve) => {
        if (cancelled) return resolve();
        const img = new Image();
        img.src = frameUrls[i];
        img.onload = () => {
          if (cancelled) return resolve();
          imagesRef.current[i] = img;
          loadedMaskRef.current[i] = true;
          if (i === 0) {
            onFirstFrameReady?.();
            drawFrame(0);
          }
          if (isReduced && i === total - 1) {
            drawFrame(total - 1);
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    (async () => {
      await loadFrame(isReduced ? total - 1 : 0);
      if (isReduced) return;

      const stride8 = [];
      for (let i = 8; i < total; i += 8) stride8.push(i);
      await Promise.all(stride8.map(loadFrame));

      // Load remaining in small batches so main thread stays silky
      const rest = [];
      for (let i = 1; i < total; i++) {
        if (i % 8 !== 0) rest.push(i);
      }
      for (let i = 0; i < rest.length; i += 12) {
        if (cancelled) break;
        await Promise.all(rest.slice(i, i + 12).map(loadFrame));
      }
    })();

    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", handleResize);

    if (isReduced) {
      return () => {
        cancelled = true;
        window.removeEventListener("resize", handleResize);
      };
    }

    const state = { frame: 0 };
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.35,
      onUpdate: (self) => {
        const p = self.progress;
        setProgress(p);
        onProgressChange?.(p);
        const target = Math.min(total - 1, Math.max(0, Math.round(p * (total - 1))));
        if (target !== currentFrameRef.current) {
          currentFrameRef.current = target;
          state.frame = target;
          drawFrame(target);
        }
      },
    });

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
      st.kill();
    };
  }, [onFirstFrameReady, onProgressChange]);

  const activeBeat =
    HERO_BEATS.find((b) => progress >= b.start && progress < b.end) ||
    HERO_BEATS[HERO_BEATS.length - 1];

  // Cross-fade canvas out smoothly (85% -> 96%) so live 3D terminal emerges immediately
  const handoffOpacity =
    !reducedMotion && progress > 0.85
      ? Math.max(0, 1 - (progress - 0.85) / 0.11)
      : 1;

  if (reducedMotion) {
    return (
      <section className="relative flex min-h-[90svh] items-end bg-gradient-to-b from-[#FFFFFF] to-[#F0F7FF] pb-14 pt-24">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-4xl px-5">
          <div className="scrim-white rounded-3xl border border-[#BFDFFF]/80 p-6 text-center shadow-[0_20px_50px_rgba(21,101,232,0.1)] sm:p-10">
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
              Built for your business.
            </h1>
            <p className="mt-3 text-base text-[#0A0A0A]/80 sm:text-lg">
              Payment terminals and POS solutions for Canadian businesses.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <PrimaryButton href="/products/" size="lg" className="w-full sm:w-auto">
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton href="/contact/" size="lg" className="w-full sm:w-auto">
                Get in Touch
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative h-[350svh] md:h-[500svh]"
      aria-label="SimpleTech Payment Terminal Interactive Showcase"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          style={{ opacity: handoffOpacity }}
          className="h-full w-full transition-opacity duration-150"
          aria-hidden="true"
        />

        {/* Real HTML Text Overlay — Lower Third on Mobile, Bottom-Center on Desktop */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 px-4 sm:bottom-10 sm:px-6">
          <div className="mx-auto max-w-2xl">
            <div className="scrim-white pointer-events-auto rounded-3xl border border-[#BFDFFF]/80 px-5 py-5 text-center shadow-[0_20px_50px_rgba(21,101,232,0.1)] sm:px-8 sm:py-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1565E8]">
                SimpleTech Payments
              </p>
              <h1 className="font-display mt-1.5 text-[clamp(1.75rem,6vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#0A0A0A]">
                {activeBeat.title}
              </h1>
              <p className="mt-2 text-sm text-[#0A0A0A]/80 sm:text-base">
                {activeBeat.subtitle}
              </p>

              {activeBeat.hasCta && (
                <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                  <PrimaryButton href="/products/" size="md" className="w-full sm:w-auto">
                    <span>Explore Products</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </PrimaryButton>
                  <SecondaryButton href="/contact/" size="md" className="w-full sm:w-auto">
                    Get in Touch
                  </SecondaryButton>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
