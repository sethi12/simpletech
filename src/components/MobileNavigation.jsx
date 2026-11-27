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
            className="fixed inset-0 z-50 bg-[#0B3D91]/25 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />

          <motion.div
            initial={shouldReduceMotion ? false : { y: "-100%" }}
            animate={{ y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-white to-[#F0F7FF] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#BFDFFF]/60 px-5">
              <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
                <img src="/logo/simpletech-mark.svg" alt="" className="h-8 w-8" />
                <span className="font-display text-base font-bold tracking-tight text-[#0A0A0A]">
                  SimpleTech <span className="font-semibold text-[#1565E8]">Payments</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#BFDFFF] bg-white text-[#0A0A0A] transition-colors hover:bg-[#F0F7FF]"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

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
                            "flex min-h-[52px] w-full items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors",
                            isActive
                              ? "bg-[#F0F7FF] text-[#1565E8]"
                              : "text-[#0A0A0A] hover:bg-white"
                          )}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 transition-transform duration-200",
                              productsOpen && "rotate-180 text-[#1565E8]"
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
                                    className="flex min-h-[48px] flex-col justify-center rounded-2xl px-4 py-2.5 text-sm font-medium text-[#4A5568] transition-colors hover:bg-white hover:text-[#1565E8]"
                                  >
                                    <span className="font-semibold text-[#0A0A0A]">
                                      {sub.label}
                                    </span>
                                    {sub.description && (
                                      <span className="mt-0.5 text-xs text-[#4A5568]">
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
                          "flex min-h-[52px] items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors",
                          isActive
                            ? "bg-[#F0F7FF] text-[#1565E8]"
                            : "text-[#0A0A0A] hover:bg-white"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 text-[#1565E8]" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="shrink-0 border-t border-[#BFDFFF]/60 bg-white/80 p-5 backdrop-blur-md">
              <Link
                href="/contact/"
                onClick={onClose}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#1565E8] px-5 py-3.5 text-base font-semibold text-white shadow-[0_12px_30px_rgba(21,101,232,0.28)] transition-colors hover:bg-[#0B3D91]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 text-center text-xs text-[#4A5568]">
                {siteConfig.tagline}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
