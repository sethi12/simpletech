"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Layers, ShieldCheck, Headphones, Cpu, MonitorSmartphone, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  Layers,
  ShieldCheck,
  Headphones,
  Cpu,
  MonitorSmartphone,
  CreditCard,
};

export default function FeatureCard({
  icon: IconProp,
  iconName,
  title,
  description,
  compactMobile = false,
  className,
}) {
  const shouldReduce = useReducedMotion();
  const Icon = iconName ? iconMap[iconName] : IconProp;

  return (
    <motion.div
      whileHover={shouldReduce ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "glass-card group transition-shadow duration-200 hover:border-[#1565E8]/50 hover:shadow-[0_24px_55px_rgba(21,101,232,0.14)]",
        compactMobile ? "p-4 sm:p-5 lg:p-6" : "p-5 sm:p-6",
        className
      )}
    >
      {Icon && (
        <div
          className={cn(
            "inline-flex items-center justify-center rounded-2xl bg-[#F0F7FF] text-[#1565E8] transition-colors group-hover:bg-[#1565E8] group-hover:text-white",
            compactMobile
              ? "mb-3 h-9 w-9 lg:mb-4 lg:h-11 lg:w-11"
              : "mb-4 h-11 w-11"
          )}
        >
          <Icon
            className={compactMobile ? "h-4 w-4 lg:h-5 lg:w-5" : "h-5 w-5"}
            aria-hidden="true"
          />
        </div>
      )}
      <h3
        className={cn(
          "font-display font-bold text-[#0A0A0A]",
          compactMobile ? "text-sm leading-snug lg:text-lg" : "text-lg"
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "leading-relaxed text-[#4A5568]",
          compactMobile
            ? "mt-1.5 text-xs lg:mt-2 lg:text-sm"
            : "mt-2 text-sm"
        )}
      >
        {description}
      </p>
    </motion.div>
  );
}
