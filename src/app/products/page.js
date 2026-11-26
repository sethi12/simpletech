import { Suspense } from "react";
import SectionHeading from "@/components/SectionHeading";
import ProductGrid from "@/components/ProductGrid";
import ContactCTA from "@/components/ContactCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import { products } from "@/data/products";

export const metadata = {
  title: "Products — Payment Terminals & POS Systems",
  description:
    "Explore SimpleTech Payments' payment terminals, smart POS devices, complete POS systems, and accessories for Canadian businesses.",
  alternates: {
    canonical: "/products/",
  },
};

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-[#E5EAF1] bg-[#F4F6FA] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Products" },
            ]}
          />
          <SectionHeading
            eyebrow="Product Catalogue"
            title="Explore Our Payment Technology."
            description="Discover payment terminals and POS systems designed for modern business environments."
          />
          <p className="mt-4 max-w-2xl rounded-xl border border-[#E5EAF1] bg-white px-4 py-3 text-xs leading-relaxed text-[#536176]">
            <strong className="font-semibold text-[#101C32]">Note:</strong>{" "}
            Product entries and images below are illustrative sample profiles.
            Contact our team for current hardware models, availability, and
            official specifications.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-[#536176]">
                Loading product catalogue...
              </div>
            }
          >
            <ProductGrid products={products} />
          </Suspense>
        </div>
      </section>

      <ContactCTA
        title="Need Help Selecting the Right Hardware?"
        description="Speak with SimpleTech Payments to match portable terminals, countertop devices, or complete POS setups to your business."
      />
    </>
  );
}
