import { Layers, ShieldCheck, Headphones, MapPin, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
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
    icon: Layers,
    title: "Clarity Over Complexity",
    description:
      "We help businesses evaluate payment hardware and POS options in plain language, focusing on what fits daily operations.",
  },
  {
    icon: ShieldCheck,
    title: "Practical Hardware Alignment",
    description:
      "Different environments call for different tools—from wireless handheld terminals on patios to complete countertop POS workstations.",
  },
  {
    icon: Headphones,
    title: "Responsive Merchant Assistance",
    description:
      "Our team supports merchants from initial inquiry and setup guidance through ongoing day-to-day technical questions.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Company Introduction */}
      <section className="border-b border-[#E5EAF1] bg-[#F4F6FA] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About Us" },
            ]}
          />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="lg:col-span-6">
              <SectionHeading
                eyebrow="About SimpleTech Payments"
                title="Making Payment Technology Simpler for Businesses."
                description="SimpleTech Payments is a Canadian payment technology company focused on delivering dependable payment terminals, POS solutions, and merchant services."
              />
              <p className="mt-3.5 text-sm leading-relaxed text-[#536176] sm:mt-4">
                We work with businesses across restaurants, cafés, retail
                storefronts, hospitality venues, and live events to help make
                in-person checkout smoother for both staff and customers.
              </p>
              <div className="mt-6 sm:mt-7">
                <PrimaryButton href="/products" className="w-full sm:w-auto">
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PrimaryButton>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-lg shadow-[#101C32]/5">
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

      {/* What SimpleTech Payments Does */}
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
              <div className="h-full rounded-2xl border border-[#E5EAF1] bg-[#F4F6FA]/60 p-5 sm:p-7">
                <h3 className="text-lg font-semibold text-[#101C32] sm:text-xl">
                  Technology &amp; Business Solutions
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#536176] sm:mt-3">
                  Whether a business needs a single countertop terminal, wireless
                  devices for tableside service, smart touchscreen terminals, or
                  a complete POS workstation with printer and cash drawer, we
                  provide clear options tailored to the environment.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <div className="h-full rounded-2xl border border-[#E5EAF1] bg-[#F4F6FA]/60 p-5 sm:p-7">
                <h3 className="text-lg font-semibold text-[#101C32] sm:text-xl">
                  Guided Onboarding &amp; Service
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#536176] sm:mt-3">
                  We pair hardware with merchant services, POS integration
                  guidance, terminal setup assistance, and responsive technical
                  support so business owners have a single point of contact.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-y border-[#E5EAF1] bg-[#F4F6FA] py-14 sm:py-18 lg:py-20">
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
                  icon={pillar.icon}
                  title={pillar.title}
                  description={pillar.description}
                  className="h-full"
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Canadian Market Focus */}
      <section className="bg-white py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-lg shadow-[#101C32]/5">
                <img
                  src="/images/banners/canada-business.webp"
                  alt="Canadian business district supporting local merchants"
                  loading="lazy"
                  className="aspect-[16/10] max-h-[260px] w-full object-cover sm:max-h-none"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="order-1 lg:order-2 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5EAF1] bg-[#F4F6FA] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#2878E5]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Canada</span>
              </div>
              <h2 className="mt-4 text-[clamp(1.625rem,5.5vw,2.125rem)] font-bold leading-tight tracking-tight text-[#101C32] lg:text-4xl">
                Focused on Canadian Businesses.
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#536176] sm:mt-4 sm:text-base">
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
