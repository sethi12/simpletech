import { ArrowRight } from "lucide-react";
import PrimaryButton from "./PrimaryButton";
import AnimatedSection from "./AnimatedSection";

export default function ContactCTA({
  title = "Ready to Simplify Your Payments?",
  description = "Connect with SimpleTech Payments to explore the right payment solutions for your business.",
  buttonText = "Get in Touch",
  href = "/contact/",
}) {
  return (
    <section className="relative overflow-hidden border-t border-[#BFDFFF]/60 bg-gradient-to-b from-[#FFFFFF] to-[#F0F7FF] py-16 text-[#0A0A0A] sm:py-20">
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="glass-card p-8 sm:p-12">
            <h2 className="font-display text-[clamp(1.625rem,5.5vw,2.25rem)] font-bold leading-tight tracking-tight text-[#0A0A0A] lg:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-relaxed text-[#4A5568] sm:mt-4 sm:text-base lg:text-lg">
              {description}
            </p>
            <div className="mt-7 flex justify-center sm:mt-8">
              <PrimaryButton href={href} size="lg" className="w-full sm:w-auto">
                <span>{buttonText}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
