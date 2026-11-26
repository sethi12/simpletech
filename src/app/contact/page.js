import { Mail, Phone, MapPin, Clock, Briefcase, CreditCard, Headphones, MessageSquare } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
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
    email: siteConfig.contact.salesEmail,
  },
  {
    icon: CreditCard,
    title: "Merchant Services",
    description: "Questions about merchant account onboarding and payment acceptance.",
    email: siteConfig.contact.email,
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "Terminal setup assistance, connectivity troubleshooting, and help.",
    email: siteConfig.contact.supportEmail,
  },
  {
    icon: MessageSquare,
    title: "General Inquiries",
    description: "Partnerships, event deployments, or general company questions.",
    email: siteConfig.contact.email,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[#E5EAF1] bg-[#F4F6FA] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Contact Us" },
            ]}
          />
          <SectionHeading
            eyebrow="Get in Touch"
            title="Connect With SimpleTech Payments."
            description="Whether you are looking for payment terminals, POS systems, merchant services, or technical support, our team is ready to help."
          />

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {inquiryChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.title}
                  className="rounded-2xl border border-[#E5EAF1] bg-white p-4 sm:p-5"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F6FA] text-[#2878E5]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-3 text-base font-semibold text-[#101C32]">
                    {channel.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#536176]">
                    {channel.description}
                  </p>
                  <a
                    href={`mailto:${channel.email}`}
                    className="mt-2.5 inline-flex min-h-[36px] items-center break-all text-xs font-semibold text-[#2878E5] hover:underline"
                  >
                    {channel.email}
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

            {/* Direct Contact Info */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[#E5EAF1] bg-[#F4F6FA] p-5 sm:p-7">
                <h2 className="text-lg font-bold text-[#101C32]">
                  Direct Contact Details
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#536176]">
                  Placeholder contact details configured in{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 text-[11px] text-[#101C32]">
                    src/config/site.js
                  </code>
                  .
                </p>

                <div className="mt-6 space-y-4 text-sm text-[#101C32]">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2878E5]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#536176]">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="break-all font-medium hover:text-[#2878E5]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2878E5]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#536176]">
                        Phone
                      </p>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="font-medium hover:text-[#2878E5]"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2878E5]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#536176]">
                        Office
                      </p>
                      <p className="font-medium">{siteConfig.contact.addressLine1}</p>
                      <p className="text-[#536176]">{siteConfig.contact.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#2878E5]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#536176]">
                        Business Hours
                      </p>
                      <p className="font-medium">{siteConfig.contact.hours}</p>
                    </div>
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
