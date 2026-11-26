import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy" },
          ]}
        />
        <SectionHeading
          eyebrow="Legal"
          title="Privacy Policy"
          description={`Information on how ${siteConfig.name} handles website inquiries and communications.`}
        />

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#536176]">
          <p>
            This website is an informational corporate website for{" "}
            <strong className="text-[#101C32]">{siteConfig.name}</strong>. It does
            not process online purchases, store payment card details, or maintain
            user accounts.
          </p>
          <div>
            <h2 className="text-lg font-semibold text-[#101C32]">
              Contact Inquiries
            </h2>
            <p className="mt-2">
              When you use the Contact Us form, your inquiry details are formatted
              into an email draft in your own email application. No form data is
              transmitted to or stored on a backend database by this static
              website.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#101C32]">
              Questions
            </h2>
            <p className="mt-2">
              If you have questions about privacy practices, please contact us at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-[#2878E5] underline"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
