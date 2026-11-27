"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import MobileNavigation from "./MobileNavigation";

export default function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header
        id="site-header"
        className={cn(
          "fixed left-0 right-0 top-0 z-40 transition-all duration-300",
          scrolled ? "px-3 pt-3 sm:px-6" : "px-0 pt-0"
        )}
      >
        <div
          className={cn(
            "mx-auto flex items-center justify-between transition-all duration-300",
            scrolled
              ? "h-14 max-w-5xl rounded-full border border-[#BFDFFF]/80 bg-white/85 px-5 shadow-[0_14px_40px_rgba(21,101,232,0.12)] backdrop-blur-xl sm:px-6"
              : "h-16 max-w-7xl border-b border-[#BFDFFF]/50 bg-white/85 px-5 backdrop-blur-md sm:px-6 lg:h-[72px] lg:px-8"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1565E8]"
          >
            <img
              src="/logo/simpletech-mark.svg"
              alt="SimpleTech Payments logo"
              className="h-8 w-8"
            />
            <span className="font-display text-base font-bold tracking-tight text-[#0A0A0A] sm:text-lg">
              SimpleTech <span className="font-semibold text-[#1565E8]">Payments</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.dropdown) {
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-[#F0F7FF] text-[#1565E8]"
                          : "text-[#0A0A0A]/80 hover:bg-[#F0F7FF] hover:text-[#1565E8]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          dropdownOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="absolute left-0 top-full pt-2"
                        >
                          <div className="glass-card w-72 p-2">
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setDropdownOpen(false)}
                                className="block rounded-2xl p-3 transition-colors hover:bg-[#F0F7FF]"
                              >
                                <p className="text-sm font-semibold text-[#0A0A0A]">
                                  {sub.label}
                                </p>
                                {sub.description && (
                                  <p className="mt-0.5 text-xs leading-relaxed text-[#4A5568]">
                                    {sub.description}
                                  </p>
                                )}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#F0F7FF] text-[#1565E8]"
                      : "text-[#0A0A0A]/80 hover:bg-[#F0F7FF] hover:text-[#1565E8]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact/"
              className="hidden items-center gap-1.5 rounded-full bg-[#1565E8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(21,101,232,0.28)] transition-all hover:bg-[#0B3D91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1565E8] focus-visible:ring-offset-2 sm:inline-flex"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#BFDFFF] bg-white text-[#0A0A0A] transition-colors hover:bg-[#F0F7FF] lg:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation isOpen={mobileOpen} onClose={closeMobile} />
    </>
  );
}
