import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import PrimaryButton from "./PrimaryButton";
import { cn } from "@/lib/utils";

export default function IndustrySection({ solution, reversed = false }) {
  return (
    <section
      id={solution.id}
      className={cn(
        "scroll-mt-24 py-14 sm:py-18 lg:py-20",
        reversed ? "bg-[#F0F7FF]" : "bg-white"
      )}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-14">
          <AnimatedSection
            className={cn("lg:col-span-6", reversed && "lg:order-2")}
          >
            <div className="group overflow-hidden rounded-3xl border border-[#BFDFFF] bg-white shadow-[0_20px_50px_rgba(21,101,232,0.08)]">
              <img
                src={solution.image}
                alt={solution.imageAlt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection
            delay={0.06}
            className={cn("lg:col-span-6", reversed && "lg:order-1")}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]">
              {solution.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.625rem,5.5vw,2.25rem)] font-bold leading-tight tracking-tight text-[#0A0A0A] lg:text-4xl">
              {solution.title}
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[#4A5568] sm:mt-4 sm:text-base">
              {solution.description}
            </p>

            <ul className="mt-5 space-y-2.5 sm:mt-6">
              {solution.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-[#0A0A0A]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1565E8]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {solution.relevantProducts && solution.relevantProducts.length > 0 && (
              <div className="glass-card mt-6 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                  Relevant Hardware (Sample)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {solution.relevantProducts.map((prod) => (
                    <Link
                      key={prod.slug}
                      href={`/products/${prod.slug}/`}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#BFDFFF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-[#1565E8] hover:text-[#1565E8]"
                    >
                      <span>{prod.name}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7">
              <PrimaryButton href="/contact/" className="w-full sm:w-auto">
                <span>Discuss {solution.title}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
