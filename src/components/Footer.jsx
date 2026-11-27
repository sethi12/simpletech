"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const footerGroups = [
  {
    id: "company",
    title: "Company",
    colSpan: "md:col-span-2",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about/" },
      { label: "Services", href: "/services/" },
      { label: "Contact Us", href: "/contact/" },
    ],
  },
  {
    id: "products",
    title: "Products",
    colSpan: "md:col-span-3",
    links: [
      { label: "All Products", href: "/products/" },
      { label: "Portable Terminals", href: "/products/?category=Portable%20Terminals" },
      { label: "Countertop Terminals", href: "/products/?category=Countertop%20Terminals" },
      { label: "Smart POS Terminals", href: "/products/?category=Smart%20POS" },
      { label: "Complete POS Systems", href: "/products/?category=Complete%20POS%20Systems" },
    ],
  },
  {
    id: "solutions",
    title: "Solutions",
    colSpan: "md:col-span-3",
    links: [
      { label: "Restaurants & Cafés", href: "/solutions/#restaurants" },
      { label: "Retail Businesses", href: "/solutions/#retail" },
      { label: "Hospitality", href: "/solutions/#hospitality" },
      { label: "Concerts & Events", href: "/solutions/#events" },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [openGroup, setOpenGroup] = useState("products");

  const toggleGroup = (id) => {
    setOpenGroup((prev) => (prev === id ? null : id));
  };

  return (
    <footer className="border-t border-[#BFDFFF]/70 bg-[#F0F7FF] text-[#0A0A0A]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Top Dock Row for 3D Terminal */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-[#BFDFFF]/70 pb-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1565E8]">
              SimpleTech Payments
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
              Built for Canadian Commerce.
            </h2>
          </div>
          <div
            id="footer-terminal-dock"
            className="hidden h-24 w-28 shrink-0 items-center justify-center rounded-3xl border border-[#BFDFFF] bg-white/70 md:flex"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo/simpletech-mark.svg"
                alt="SimpleTech Payments logo"
                className="h-9 w-9"
              />
              <span className="font-display text-lg font-bold tracking-tight text-[#0A0A0A]">
                SimpleTech{" "}
                <span className="font-semibold text-[#1565E8]">Payments</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4A5568]">
              {siteConfig.tagline} Payment terminals, POS systems, and merchant
              solutions built for Canadian businesses.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-[#4A5568]">
              {siteConfig.contact.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#1565E8]" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-[#1565E8]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              )}
              {siteConfig.contact.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#1565E8]" aria-hidden="true" />
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="transition-colors hover:text-[#1565E8]"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>
              )}
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1565E8]" aria-hidden="true" />
                <span>
                  {[siteConfig.contact.addressLine1, siteConfig.contact.addressLine2]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Collapsible Navigation Groups */}
          <div className="divide-y divide-[#BFDFFF]/70 border-y border-[#BFDFFF]/70 md:hidden">
            {footerGroups.map((group) => {
              const isOpen = openGroup === group.id;
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isOpen}
                    className="flex min-h-[50px] w-full items-center justify-between py-3 text-left text-sm font-semibold uppercase tracking-wider text-[#0A0A0A]"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#4A5568] transition-transform duration-200",
                        isOpen && "rotate-180 text-[#1565E8]"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <ul className="space-y-2 pb-4 pt-1 text-sm">
                      {group.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className="inline-flex min-h-[36px] items-center text-[#4A5568] transition-colors hover:text-[#1565E8]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Navigation Columns */}
          {footerGroups.map((group) => (
            <div key={group.id} className={cn("hidden md:block", group.colSpan)}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#4A5568] transition-colors hover:text-[#1565E8]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#BFDFFF]/70 pt-7 text-xs text-[#4A5568] sm:flex-row sm:items-center lg:mt-12 lg:pt-8">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {siteConfig.social.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#1565E8]"
              >
                {s.name}
              </a>
            ))}
            <Link href="/privacy/" className="transition-colors hover:text-[#1565E8]">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="transition-colors hover:text-[#1565E8]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
