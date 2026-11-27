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
    <section className="bg-white pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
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

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4A5568]">
          <p>
            This website is a static corporate website for{" "}
            <strong className="text-[#0A0A0A]">{siteConfig.name}</strong>. It does
            not process online purchases, store payment card details, or maintain
            user accounts.
          </p>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0A0A0A]">
              Contact Form Submissions
            </h2>
            <p className="mt-2">
              When you submit an inquiry through the Contact Us form, your name,
              business name, email address, phone number, province, business type,
              and message are transmitted directly to our configured static form
              service solely so our team can respond to your request.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0A0A0A]">
              Session Preferences
            </h2>
            <p className="mt-2">
              We use browser session storage only to remember whether you have
              already viewed the opening 3D intro during your current browsing
              session. No advertising or cross-site tracking cookies are set.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
