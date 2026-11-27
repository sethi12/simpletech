import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${siteConfig.name}.`,
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <section className="bg-white pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Terms & Conditions" },
          ]}
        />
        <SectionHeading
          eyebrow="Legal"
          title="Terms & Conditions"
          description={`General terms governing use of the ${siteConfig.name} informational website.`}
        />

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4B5563]">
          <p>
            The content on this website is provided for general informational and
            promotional purposes regarding {siteConfig.name} payment terminals,
            POS systems, and merchant services in Canada.
          </p>
          <div>
            <h2 className="text-lg font-semibold text-[#0A0A0A]">
              Illustrative Product Information
            </h2>
            <p className="mt-2">
              Product images, sample descriptions, and illustrative specifications
              displayed on this site are subject to change and do not constitute
              a binding offer or warranty. Please contact our team for official
              hardware specifications, pricing, and merchant agreements.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#0A0A0A]">
              Contact
            </h2>
            <p className="mt-2">
              For questions regarding these terms, reach out to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-[#1565E8] underline"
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
