import Breadcrumbs from "@/components/Breadcrumbs";
import AnimatedPageHeader from "@/components/AnimatedPageHeader";
import ServiceCard from "@/components/ServiceCard";
import ContactCTA from "@/components/ContactCTA";
import AnimatedSection from "@/components/AnimatedSection";
import { detailedServices } from "@/data/services";

export const metadata = {
  title: "Services — Merchant Services, POS Integration & Support",
  description:
    "Learn about merchant services, payment processing solutions, POS integration, terminal setup assistance, technical support, and event payment solutions from SimpleTech Payments.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesPage() {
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
              { label: "Services" },
            ]}
          />
          <AnimatedPageHeader
            eyebrow="Our Services"
            title="Practical Services That Support Every Transaction."
            description="Beyond hardware, SimpleTech Payments helps Canadian businesses with merchant onboarding, POS integration, terminal setup, and ongoing technical support."
          />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {detailedServices.map((service, idx) => (
              <AnimatedSection key={service.id} delay={idx * 0.05}>
                <ServiceCard
                  iconName={service.iconName}
                  title={service.title}
                  subtitle={service.subtitle}
                  description={service.description}
                  highlights={service.highlights}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        title="Ready to Discuss Merchant Services or Support?"
        description="Reach out to SimpleTech Payments to speak with our team about merchant onboarding, POS integration, or technical assistance."
      />
    </>
  );
}
