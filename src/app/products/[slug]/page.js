import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Check,
  Wifi,
  CreditCard,
  Building2,
  ArrowRight,
  Info,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import PrimaryButton from "@/components/PrimaryButton";
import ContactCTA from "@/components/ContactCTA";
import AnimatedSection from "@/components/AnimatedSection";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${product.slug}/`,
    },
    openGraph: {
      title: `${product.name} | SimpleTech Payments`,
      description: product.shortDescription,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug, 3);

  return (
    <>
      <section className="border-b border-[#BFDFFF]/60 bg-white pb-10 pt-24 sm:pb-14 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* 1. Breadcrumb navigation */}
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* 2. Product image gallery */}
            <div className="lg:col-span-6">
              <ProductGallery
                images={product.gallery || [product.image]}
                productName={product.name}
              />
            </div>

            {/* 3 & 4. Product name, category & description */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F0F7FF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1565E8]">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="rounded-full border border-[#E2EAF5] px-3 py-1 text-xs font-medium text-[#4B5563]">
                    {product.badge}
                  </span>
                )}
              </div>

              <h1 className="mt-3.5 text-[clamp(1.75rem,6vw,2.25rem)] font-bold leading-tight tracking-tight text-[#0A0A0A] sm:mt-4 lg:text-4xl">
                {product.name}
              </h1>

              <p className="mt-3.5 text-[15px] leading-relaxed text-[#4B5563] sm:mt-4 sm:text-base">
                {product.fullDescription}
              </p>

              {/* Sample disclaimer */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#E2EAF5] bg-[#F0F7FF] p-3.5 text-xs leading-relaxed text-[#4B5563]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1565E8]"
                  aria-hidden="true"
                />
                <span>
                  Illustrative product profile and imagery. Contact SimpleTech
                  Payments for official hardware specifications and availability.
                </span>
              </div>

              {/* 5. Key features */}
              {product.features && product.features.length > 0 && (
                <div className="mt-7 sm:mt-8">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0A0A0A]">
                    Key Features
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1565E8]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Primary Inquiry CTA */}
              <div className="mt-8 flex flex-col gap-3 border-t border-[#E2EAF5] pt-6 sm:flex-row sm:items-center sm:gap-4">
                <PrimaryButton href="/contact" size="lg" className="w-full sm:w-auto">
                  <span>Inquire About This Product</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PrimaryButton>
                <Link
                  href="/products"
                  className="inline-flex min-h-[44px] items-center justify-center text-sm font-semibold text-[#4B5563] transition-colors hover:text-[#0A0A0A]"
                >
                  Back to All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6, 7, 8, 9. Specifications, Connectivity, Payment Methods, Suitable Industries */}
      <section className="bg-[#F0F7FF] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
            {/* 6. Technical specifications (Clean stacked mobile rows) */}
            <AnimatedSection className="glass-card p-5 sm:p-6 lg:col-span-6">
              <h2 className="font-display text-lg font-bold text-[#0A0A0A]">
                Specifications Overview
              </h2>
              <dl className="mt-4 divide-y divide-[#BFDFFF]/60">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#4A5568] sm:text-sm sm:font-medium sm:normal-case sm:tracking-normal">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#0A0A0A] sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </AnimatedSection>

            {/* 7, 8, 9. Connectivity, Payment Methods, Industries */}
            <div className="space-y-5 sm:space-y-6 lg:col-span-6">
              <AnimatedSection delay={0.05} className="glass-card p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <Wifi className="h-5 w-5 text-[#1565E8]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#0A0A0A]">
                    Connectivity Information
                  </h2>
                </div>
                <ul className="mt-3 space-y-2">
                  {product.connectivity.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#4A5568]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1565E8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>

              <AnimatedSection delay={0.1} className="glass-card p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <CreditCard
                    className="h-5 w-5 text-[#1565E8]"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg font-bold text-[#0A0A0A]">
                    Supported Payment Methods
                  </h2>
                </div>
                <ul className="mt-3 space-y-2">
                  {product.paymentMethods.map((method) => (
                    <li
                      key={method}
                      className="flex items-center gap-2.5 text-sm text-[#4A5568]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1565E8]" />
                      <span>{method}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>

              <AnimatedSection delay={0.15} className="glass-card p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <Building2
                    className="h-5 w-5 text-[#1565E8]"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg font-bold text-[#0A0A0A]">
                    Suitable Industries
                  </h2>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.industries.map((ind) => (
                    <span
                      key={ind}
                      className="rounded-full border border-[#BFDFFF] bg-[#F0F7FF] px-3.5 py-1.5 text-xs font-semibold text-[#0A0A0A]"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Related products */}
      {relatedProducts.length > 0 && (
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-[#0A0A0A]">
              Related Payment Solutions
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-6 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.slug} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. Contact CTA */}
      <ContactCTA
        title="Questions About This Terminal?"
        description="Connect with SimpleTech Payments to request current hardware details, compatibility information, and merchant onboarding support."
      />
    </>
  );
}
