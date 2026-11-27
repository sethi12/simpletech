import { MapPin, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import AnimatedPageHeader from "@/components/AnimatedPageHeader";
import SectionHeading from "@/components/SectionHeading";
import FeatureCard from "@/components/FeatureCard";
import ContactCTA from "@/components/ContactCTA";
import AnimatedSection from "@/components/AnimatedSection";
import PrimaryButton from "@/components/PrimaryButton";

export const metadata = {
  title: "About Us",
  description:
    "Learn about SimpleTech Payments — providing payment terminals, POS systems, and merchant solutions designed to simplify payments for Canadian businesses.",
  alternates: {
    canonical: "/about/",
  },
};

const approachPillars = [
  {
    iconName: "Layers",
    title: "Clarity Over Complexity",
    description:
      "We help businesses evaluate payment hardware and POS options in plain language, focusing on what fits daily operations.",
  },
  {
    iconName: "ShieldCheck",
    title: "Practical Hardware Alignment",
    description:
      "Different environments call for different tools—from wireless handheld terminals on patios to complete countertop POS workstations.",
  },
  {
    iconName: "Headphones",
    title: "Responsive Merchant Assistance",
    description:
      "Our team supports merchants from initial inquiry and setup guidance through ongoing day-to-day technical questions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#BFDFFF]/60 bg-gradient-to-b from-[#FFFFFF] to-[#F0F7FF] pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#BFDFFF]/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About Us" },
            ]}
          />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <AnimatedPageHeader
                eyebrow="About SimpleTech Payments"
                title="Making Payment Technology Simpler for Businesses."
                description="SimpleTech Payments is a Canadian payment technology company focused on delivering dependable payment terminals, POS solutions, and merchant services."
              >
                <p className="mt-3.5 text-sm leading-relaxed text-[#4A5568] sm:mt-4">
                  We work with businesses across restaurants, cafés, retail
                  storefronts, hospitality venues, and live events to help make
                  in-person checkout smoother for both staff and customers.
                </p>
                <div className="mt-6 sm:mt-7">
                  <PrimaryButton href="/products/" className="w-full sm:w-auto">
                    <span>Explore Our Products</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </PrimaryButton>
                </div>
              </AnimatedPageHeader>
            </div>

            <AnimatedSection delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#BFDFFF] bg-white shadow-[0_20px_50px_rgba(21,101,232,0.1)]">
                <img
                  src="/images/banners/about-company.webp"
                  alt="Modern SimpleTech Payments business technology workspace"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              eyebrow="What We Do"
              title="Payment Hardware, POS Systems, and Merchant Support."
              description="Our focus is helping Canadian businesses equip their counters and mobile staff with modern payment technology."
            />
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:gap-6">
            <AnimatedSection>
              <div className="glass-card h-full p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0A0A0A] sm:text-xl">
                  Technology &amp; Business Solutions
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568] sm:mt-3">
                  Whether a business needs a single countertop terminal, wireless
                  devices for tableside service, smart touchscreen terminals, or
                  a complete POS workstation with printer and cash drawer, we
                  provide clear options tailored to the environment.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <div className="glass-card h-full p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0A0A0A] sm:text-xl">
                  Guided Onboarding &amp; Service
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568] sm:mt-3">
                  We pair hardware with merchant services, POS integration
                  guidance, terminal setup assistance, and responsive technical
                  support so business owners have a single point of contact.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="border-y border-[#BFDFFF]/60 bg-[#F0F7FF] py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Our Approach"
              title="Built Around Real Checkout Workflows."
            />
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
            {approachPillars.map((pillar, idx) => (
              <AnimatedSection key={pillar.title} delay={idx * 0.06}>
                <FeatureCard
                  iconName={pillar.iconName}
                  title={pillar.title}
                  description={pillar.description}
                  className="h-full"
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#BFDFFF] bg-white shadow-[0_20px_50px_rgba(21,101,232,0.1)]">
                <img
                  src="/images/banners/canada-business.webp"
                  alt="Canadian business district supporting local merchants"
                  loading="lazy"
                  className="aspect-[16/10] max-h-[260px] w-full object-cover sm:max-h-none"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="order-1 lg:order-2 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDFFF] bg-[#F0F7FF] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1565E8]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Canada</span>
              </div>
              <h2 className="font-display mt-4 text-[clamp(1.625rem,5.5vw,2.25rem)] font-bold leading-tight tracking-tight text-[#0A0A0A] lg:text-4xl">
                Focused on Canadian Businesses.
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#4A5568] sm:mt-4 sm:text-base">
                SimpleTech Payments serves businesses operating in Canada,
                helping merchants adopt modern contactless, chip &amp; PIN, and
                POS payment solutions designed for everyday reliability.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
