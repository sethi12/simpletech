import { MapPin, Briefcase, CreditCard, Headphones, MessageSquare } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import AnimatedPageHeader from "@/components/AnimatedPageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact SimpleTech Payments for sales inquiries, merchant services, general questions, or technical support across Canada.",
  alternates: {
    canonical: "/contact/",
  },
};

const inquiryChannels = [
  {
    icon: Briefcase,
    title: "Sales Inquiries",
    description: "Explore payment terminals, smart POS devices, and workstation bundles.",
  },
  {
    icon: CreditCard,
    title: "Merchant Services",
    description: "Questions about merchant account onboarding and payment acceptance.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "Terminal setup assistance, connectivity troubleshooting, and help.",
  },
  {
    icon: MessageSquare,
    title: "General Inquiries",
    description: "Partnerships, event deployments, or general company questions.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[#BFDFFF]/60 bg-[#F0F7FF] pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact Us" },
            ]}
          />
          <AnimatedPageHeader
            eyebrow="Get in Touch"
            title="Connect With SimpleTech Payments."
            description="Whether you are looking for payment terminals, POS systems, merchant services, or technical support, our team is ready to help."
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {inquiryChannels.map((channel, idx) => {
              const Icon = channel.icon;
              return (
                <AnimatedSection key={channel.title} delay={idx * 0.05}>
                  <div className="glass-card h-full p-5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F0F7FF] text-[#1565E8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-display mt-3 text-base font-semibold text-[#0A0A0A]">
                      {channel.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5568]">
                      {channel.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="glass-card p-6 sm:p-7">
                <h2 className="font-display text-lg font-bold text-[#0A0A0A]">
                  Serving Canadian Businesses
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                  Use the inquiry form to connect with our team regarding
                  payment terminals, POS systems, or merchant services.
                </p>
                <div className="mt-5 flex items-start gap-3 text-sm text-[#0A0A0A]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1565E8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                      Region
                    </p>
                    <p className="font-medium">{siteConfig.country}</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
