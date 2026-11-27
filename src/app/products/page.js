import { Suspense } from "react";
import AnimatedPageHeader from "@/components/AnimatedPageHeader";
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
      <section className="relative overflow-hidden border-b border-[#BFDFFF]/60 bg-gradient-to-b from-[#FFFFFF] to-[#F0F7FF] pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#BFDFFF]/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Products" },
            ]}
          />
          <AnimatedPageHeader
            eyebrow="Product Catalogue"
            title="Explore Our Payment Technology."
            description="Discover payment terminals and POS systems designed for modern business environments."
          >
            <p className="glass-card mt-5 max-w-2xl px-5 py-3.5 text-xs leading-relaxed text-[#4A5568]">
              <strong className="font-semibold text-[#0A0A0A]">Note:</strong>{" "}
              Product entries and images below are illustrative sample profiles.
              Contact our team for current hardware models, availability, and
              official specifications.
            </p>
          </AnimatedPageHeader>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-[#4A5568]">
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
