import Breadcrumbs from "@/components/Breadcrumbs";
import AnimatedPageHeader from "@/components/AnimatedPageHeader";
import IndustrySection from "@/components/IndustrySection";
import ContactCTA from "@/components/ContactCTA";
import { solutionSections } from "@/data/solutions";

export const metadata = {
  title: "Industry Solutions",
  description:
    "Explore payment terminal and POS solutions tailored for restaurants, cafés, retail businesses, hospitality venues, and events across Canada.",
  alternates: {
    canonical: "/solutions/",
  },
};

export default function SolutionsPage() {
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
              { label: "Solutions" },
            ]}
          />
          <AnimatedPageHeader
            eyebrow="Industry Solutions"
            title="Payment Solutions Tailored to Your Business Environment."
            description="Every industry has its own pace and checkout workflow. Explore how SimpleTech Payments supports restaurants, retail stores, hospitality operators, and live events."
          >
            <div className="no-scrollbar -mx-5 mt-7 flex flex-nowrap gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {solutionSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center rounded-full border border-[#BFDFFF] bg-white px-4 py-2 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#1565E8] hover:bg-[#F0F7FF] hover:text-[#1565E8]"
                >
                  {sec.title}
                </a>
              ))}
            </div>
          </AnimatedPageHeader>
        </div>
      </section>

      {solutionSections.map((solution, idx) => (
        <IndustrySection
          key={solution.id}
          solution={solution}
          reversed={idx % 2 === 1}
        />
      ))}

      <ContactCTA
        title="Not Sure Which Setup Fits Your Operations?"
        description="Tell us about your counter layout, mobile needs, and industry—our team will help recommend an appropriate configuration."
      />
    </>
  );
}
