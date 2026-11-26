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
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    id: "products",
    title: "Products",
    colSpan: "md:col-span-3",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Portable Terminals", href: "/products?category=Portable%20Terminals" },
      { label: "Countertop Terminals", href: "/products?category=Countertop%20Terminals" },
      { label: "Smart POS Terminals", href: "/products?category=Smart%20POS" },
      { label: "Complete POS Systems", href: "/products?category=Complete%20POS%20Systems" },
    ],
  },
  {
    id: "solutions",
    title: "Solutions",
    colSpan: "md:col-span-3",
    links: [
      { label: "Restaurants & Cafés", href: "/solutions#restaurants" },
      { label: "Retail Businesses", href: "/solutions#retail" },
      { label: "Hospitality", href: "/solutions#hospitality" },
      { label: "Concerts & Events", href: "/solutions#events" },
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
    <footer className="border-t border-white/10 bg-[#101C32] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo/simpletech-mark.svg"
                alt="SimpleTech Payments logo"
                className="h-9 w-9"
              />
              <span className="text-lg font-bold tracking-tight text-white">
                SimpleTech{" "}
                <span className="font-semibold text-[#3B82F6]">Payments</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.tagline} Payment terminals, POS systems, and merchant
              solutions built for Canadian businesses.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                <span>
                  {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Collapsible Navigation Groups */}
          <div className="divide-y divide-white/10 border-y border-white/10 md:hidden">
            {footerGroups.map((group) => {
              const isOpen = openGroup === group.id;
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isOpen}
                    className="flex min-h-[50px] w-full items-center justify-between py-3 text-left text-sm font-semibold uppercase tracking-wider text-white"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-slate-400 transition-transform duration-200",
                        isOpen && "rotate-180 text-[#3B82F6]"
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
                            className="inline-flex min-h-[36px] items-center text-slate-400 transition-colors hover:text-white"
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

          {/* Desktop Navigation Columns (Preserved) */}
          {footerGroups.map((group) => (
            <div key={group.id} className={cn("hidden md:block", group.colSpan)}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 transition-colors hover:text-white"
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
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center lg:mt-12 lg:pt-8">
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
                className="transition-colors hover:text-white"
              >
                {s.name}
              </a>
            ))}
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
