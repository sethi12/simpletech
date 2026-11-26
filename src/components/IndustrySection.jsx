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
        "scroll-mt-20 py-14 sm:py-18 lg:py-20",
        reversed ? "bg-[#F4F6FA]" : "bg-white"
      )}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-14">
          {/* Image */}
          <AnimatedSection
            className={cn(
              "lg:col-span-6",
              reversed && "lg:order-2"
            )}
          >
            <div className="overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-lg shadow-[#101C32]/5">
              <img
                src={solution.image}
                alt={solution.imageAlt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection
            delay={0.06}
            className={cn(
              "lg:col-span-6",
              reversed && "lg:order-1"
            )}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2878E5]">
              {solution.eyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.625rem,5.5vw,2.125rem)] font-bold leading-tight tracking-tight text-[#101C32] lg:text-4xl">
              {solution.title}
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[#536176] sm:mt-4 sm:text-base">
              {solution.description}
            </p>

            {/* Benefits */}
            <ul className="mt-5 space-y-2.5 sm:mt-6">
              {solution.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-[#101C32]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2878E5]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Relevant Products */}
            {solution.relevantProducts && solution.relevantProducts.length > 0 && (
              <div className="mt-6 rounded-xl border border-[#E5EAF1] bg-[#F4F6FA]/80 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#536176]">
                  Relevant Hardware (Sample)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {solution.relevantProducts.map((prod) => (
                    <Link
                      key={prod.slug}
                      href={`/products/${prod.slug}`}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#E5EAF1] bg-white px-3 py-1.5 text-xs font-medium text-[#101C32] transition-colors hover:border-[#2878E5] hover:text-[#2878E5]"
                    >
                      <span>{prod.name}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7">
              <PrimaryButton href="/contact" className="w-full sm:w-auto">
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
