"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export default function MobileNavigation({ isOpen, onClose }) {
  const pathname = usePathname();
  const [productsOpen, setProductsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#101C32]/65 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />

          <motion.div
            initial={shouldReduceMotion ? false : { y: "-100%" }}
            animate={{ y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Header Bar */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E5EAF1] px-5">
              <Link
                href="/"
                onClick={onClose}
                className="flex items-center gap-2.5"
              >
                <img
                  src="/logo/simpletech-mark.svg"
                  alt=""
                  className="h-8 w-8"
                />
                <span className="text-base font-bold tracking-tight text-[#101C32]">
                  SimpleTech <span className="font-semibold text-[#2878E5]">Payments</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5EAF1] bg-[#F4F6FA] text-[#101C32] transition-colors hover:bg-[#E5EAF1]"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Links */}
            <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile menu">
              <ul className="space-y-1.5">
                {siteConfig.navigation.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  if (item.dropdown) {
                    return (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => setProductsOpen((prev) => !prev)}
                          aria-expanded={productsOpen}
                          className={cn(
                            "flex min-h-[52px] w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                            isActive
                              ? "bg-[#F4F6FA] text-[#2878E5]"
                              : "text-[#101C32] hover:bg-[#F4F6FA]"
                          )}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 transition-transform duration-200",
                              productsOpen && "rotate-180 text-[#2878E5]"
                            )}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {productsOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pl-3 pt-1"
                            >
                              {item.dropdown.map((sub) => (
                                <li key={sub.label}>
                                  <Link
                                    href={sub.href}
                                    onClick={onClose}
                                    className="flex min-h-[48px] flex-col justify-center rounded-xl px-4 py-2.5 text-sm font-medium text-[#536176] transition-colors hover:bg-[#F4F6FA] hover:text-[#2878E5]"
                                  >
                                    <span className="font-semibold text-[#101C32]">
                                      {sub.label}
                                    </span>
                                    {sub.description && (
                                      <span className="mt-0.5 text-xs text-[#536176]">
                                        {sub.description}
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex min-h-[52px] items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                          isActive
                            ? "bg-[#F4F6FA] text-[#2878E5]"
                            : "text-[#101C32] hover:bg-[#F4F6FA]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom CTA */}
            <div className="shrink-0 border-t border-[#E5EAF1] bg-[#F4F6FA] p-5">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#2878E5] px-5 py-3.5 text-base font-semibold text-white shadow-sm shadow-[#2878E5]/25 transition-colors hover:bg-[#3B82F6]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 text-center text-xs text-[#536176]">
                {siteConfig.tagline}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
