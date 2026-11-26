import Link from "next/link";
import {
  Cpu,
  MonitorSmartphone,
  CreditCard,
  Headphones,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import FeatureCard from "@/components/FeatureCard";
import IndustryCard from "@/components/IndustryCard";
import ServiceCard from "@/components/ServiceCard";
import PrimaryButton from "@/components/PrimaryButton";
import ContactCTA from "@/components/ContactCTA";
import AnimatedSection from "@/components/AnimatedSection";
import { featuredCategories } from "@/data/products";
import { industriesHome } from "@/data/solutions";
import { homeServices } from "@/data/services";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description:
    "Discover professional payment terminals, POS systems, and merchant services designed to help Canadian businesses streamline checkout.",
  alternates: {
    canonical: "/",
  },
};

const companyHighlights = [
  {
    icon: Cpu,
    title: "Payment Technology",
    description:
      "Wireless, countertop, and smart terminals built for everyday checkout.",
  },
  {
    icon: MonitorSmartphone,
    title: "POS Solutions",
    description:
      "Integrated point-of-sale equipment connecting payments and counter workflows.",
  },
  {
    icon: CreditCard,
    title: "Merchant Services",
    description:
      "Clear guidance on merchant accounts and card acceptance for your business.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Accessible onboarding assistance and responsive technical support.",
  },
];

const whySimpleTechPoints = [
  {
    title: "Solutions for different business environments",
    description:
      "From single-counter retail shops to busy dining rooms, patios, and outdoor events, hardware options are matched to how you operate.",
  },
  {
    title: "Modern payment technology",
    description:
      "Clean, intuitive terminals supporting contactless tap, chip & PIN, and mobile wallet experiences customers expect.",
  },
  {
    title: "Merchant-focused assistance",
    description:
      "Straightforward conversations about hardware and merchant services without unnecessary complexity.",
  },
  {
    title: "Straightforward support experience",
    description:
      "Direct access to our team when you need setup guidance, configuration help, or troubleshooting.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <HeroSection />

      {/* Section 2 — Trust / Value Strip (2-col on mobile, 4-col on desktop) */}
      <section className="border-b border-[#E5EAF1] bg-[#F4F6FA] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
            {companyHighlights.map((item, idx) => (
              <AnimatedSection key={item.title} delay={idx * 0.05}>
                <FeatureCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  compactMobile
                  className="h-full"
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Featured Products (Horizontal peek carousel on mobile, 4-col grid on desktop) */}
      <section className="bg-white py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <AnimatedSection className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
            <SectionHeading
              eyebrow="Hardware & POS"
              title="Payment Solutions Designed Around Your Business."
              description="Explore our core categories of payment terminals and point-of-sale workstations. Contact our team to discuss the right configuration."
            />
            <Link
              href="/products"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2878E5] transition-colors hover:text-[#101C32]"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </AnimatedSection>

          <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mt-10 lg:mx-0 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
            {featuredCategories.map((cat, idx) => (
              <AnimatedSection
                key={cat.id}
                delay={idx * 0.06}
                className="w-[82vw] max-w-[320px] shrink-0 snap-start lg:w-auto lg:max-w-none"
              >
                <Link
                  href={cat.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#2878E5]/35 hover:shadow-xl hover:shadow-[#101C32]/6"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F4F6FA]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 lg:p-6">
                    <h3 className="text-base font-semibold text-[#101C32] transition-colors group-hover:text-[#2878E5] lg:text-lg">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#536176] lg:mt-2">
                      {cat.description}
                    </p>
                    <div className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#2878E5] lg:mt-5">
                      <span>View Details</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — POS Systems (Mobile: Heading -> Desc -> Image -> CTA; Desktop: Image left, Content right) */}
      <section className="border-y border-[#E5EAF1] bg-[#F4F6FA] py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-14">
            {/* Desktop Image Left / Mobile Image 3rd */}
            <AnimatedSection className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-lg shadow-[#101C32]/5">
                <img
                  src="/images/products/complete-pos-system.webp"
                  alt="Illustrative complete POS workstation with touchscreen monitor, receipt printer, cash drawer, and payment terminal"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              {/* Mobile CTA beneath image */}
              <div className="mt-6 lg:hidden">
                <PrimaryButton
                  href="/products?category=Complete%20POS%20Systems"
                  size="lg"
                  className="w-full"
                >
                  <span>Explore POS Solutions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PrimaryButton>
              </div>
            </AnimatedSection>

            {/* Heading + Description (1st on Mobile, Right on Desktop) */}
            <AnimatedSection delay={0.06} className="order-1 lg:order-2 lg:col-span-6">
              <SectionHeading
                eyebrow="Point of Sale"
                title="More Than Payments. Complete Business Solutions."
                description="Explore modern POS equipment and payment technology designed to support everyday business operations."
              />
              <p className="mt-3.5 text-sm leading-relaxed text-[#536176] lg:mt-4">
                Whether you need a compact smart terminal or a full counter
                workstation with touchscreen display, receipt printer, and cash
                drawer, SimpleTech Payments helps align your hardware with your
                daily workflow.
              </p>
              {/* Desktop CTA */}
              <div className="mt-8 hidden lg:block">
                <PrimaryButton
                  href="/products?category=Complete%20POS%20Systems"
                  size="lg"
                >
                  <span>Explore POS Solutions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PrimaryButton>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Section 5 — Industries We Serve (Mobile dark-overlay cards, Desktop white cards) */}
      <section className="bg-white py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Industries"
              title="Built for the Way Your Business Works."
              description="From dining rooms and retail counters to hotels and live events, discover payment setups tailored to your environment."
            />
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-6">
            {industriesHome.map((industry, idx) => (
              <AnimatedSection key={industry.id} delay={idx * 0.06}>
                <IndustryCard industry={industry} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 — Merchant Services (2-col on mobile, 4-col on desktop) */}
      <section className="border-y border-[#E5EAF1] bg-[#F4F6FA] py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <AnimatedSection className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
            <SectionHeading
              eyebrow="Services"
              title="Everything Your Business Needs to Move Forward."
              description="Practical merchant services, integration assistance, and technical support to keep your checkout running smoothly."
            />
            <Link
              href="/services"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2878E5] transition-colors hover:text-[#101C32]"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </AnimatedSection>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-6">
            {homeServices.map((service, idx) => (
              <AnimatedSection key={service.id} delay={idx * 0.06}>
                <ServiceCard
                  iconName={service.iconName}
                  title={service.title}
                  description={service.description}
                  compactMobile
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — Why SimpleTech */}
      <section className="bg-white py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why SimpleTech"
                title="Technology. Simplicity. Business Growth."
                description="We focus on clear communication, dependable payment hardware, and a straightforward experience for Canadian business owners."
              />
              <div className="mt-6 lg:mt-8">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#2878E5] transition-colors hover:text-[#101C32]"
                >
                  <span>Learn About SimpleTech Payments</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 lg:col-span-7 lg:gap-6">
              {whySimpleTechPoints.map((point, idx) => (
                <AnimatedSection key={point.title} delay={idx * 0.06}>
                  <div className="flex h-full items-start gap-3.5 rounded-2xl border border-[#E5EAF1] bg-[#F4F6FA]/70 p-4 sm:flex-col sm:gap-0 sm:p-6">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5] sm:mt-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-[15px] font-semibold leading-snug text-[#101C32] sm:mt-3 sm:text-base">
                        {point.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#536176] sm:mt-2 sm:text-sm">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8 — Canadian Market */}
      <section className="border-t border-[#E5EAF1] bg-[#F4F6FA] py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5EAF1] bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#2878E5]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Canadian Business Focus</span>
              </div>
              <h2 className="mt-4 text-[clamp(1.625rem,5.5vw,2.125rem)] font-bold leading-tight tracking-tight text-[#101C32] lg:text-4xl">
                Supporting Businesses Across Canada.
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-[#536176] sm:mt-4 sm:text-base">
                Payment technology and business solutions designed for the needs
                of Canadian merchants. Whether you are opening a new storefront
                or upgrading existing counter hardware, our team works with you
                to find a practical fit.
              </p>
              <div className="mt-6 sm:mt-8">
                <PrimaryButton href="/contact" className="w-full sm:w-auto">
                  <span>Connect With Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PrimaryButton>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-lg shadow-[#101C32]/5">
                <img
                  src="/images/banners/canada-business.webp"
                  alt="Modern Canadian urban business district at dusk"
                  loading="lazy"
                  className="aspect-[16/10] max-h-[260px] w-full object-cover sm:max-h-[320px] lg:max-h-none"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Section 9 — Final CTA */}
      <ContactCTA />
    </>
  );
}
