"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CreditCard,
  ShieldCheck,
  Layers,
  Headphones,
  Settings,
  Sparkles,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  CreditCard,
  ShieldCheck,
  Layers,
  Headphones,
  Settings,
  Sparkles,
};

export default function ServiceCard({
  iconName,
  title,
  subtitle,
  description,
  highlights,
  compactMobile = false,
  className,
}) {
  const Icon = iconMap[iconName] || CreditCard;
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduce ? undefined : { y: -5 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={cn(
        "glass-card group flex h-full flex-col transition-shadow duration-200 hover:border-[#1565E8]/50 hover:shadow-[0_24px_55px_rgba(21,101,232,0.14)]",
        compactMobile ? "p-4 sm:p-5 lg:p-7" : "p-5 sm:p-7",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center justify-center rounded-2xl bg-[#F0F7FF] text-[#1565E8] transition-colors group-hover:bg-[#1565E8] group-hover:text-white",
          compactMobile
            ? "mb-3.5 h-10 w-10 lg:mb-5 lg:h-12 lg:w-12"
            : "mb-5 h-12 w-12"
        )}
      >
        <Icon
          className={compactMobile ? "h-5 w-5 lg:h-6 lg:w-6" : "h-6 w-6"}
          aria-hidden="true"
        />
      </div>
      {subtitle && (
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#1565E8]">
          {subtitle}
        </p>
      )}
      <h3
        className={cn(
          "font-display font-bold text-[#0A0A0A]",
          compactMobile ? "text-sm leading-snug lg:text-xl" : "text-xl"
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "leading-relaxed text-[#4A5568]",
          compactMobile
            ? "mt-1.5 text-xs lg:mt-2.5 lg:text-sm"
            : "mt-2.5 text-sm"
        )}
      >
        {description}
      </p>
      {highlights && highlights.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-[#BFDFFF]/60 pt-4">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[#4A5568]"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1565E8]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}
