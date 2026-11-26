import { ArrowRight } from "lucide-react";
import PrimaryButton from "./PrimaryButton";
import AnimatedSection from "./AnimatedSection";

export default function ContactCTA({
  title = "Ready to Simplify Your Payments?",
  description = "Connect with SimpleTech Payments to explore the right payment solutions for your business.",
  buttonText = "Get in Touch",
  href = "/contact",
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#101C32] to-[#142541] bg-fintech-grid py-14 text-white sm:py-20">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#2878E5]/25 blur-[100px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-[clamp(1.625rem,5.5vw,2.25rem)] font-bold leading-tight tracking-tight text-white lg:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:mt-4 sm:text-base lg:text-lg">
            {description}
          </p>
          <div className="mt-7 flex justify-center sm:mt-8">
            <PrimaryButton href={href} size="lg" className="w-full sm:w-auto">
              <span>{buttonText}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
