"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AnimatedPageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}) {
  const shouldReduce = useReducedMotion();

  const anim = (delay = 0) =>
    shouldReduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <div className={cn("relative", className)}>
      {eyebrow && (
        <motion.p
          {...anim(0)}
          className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h1
        {...anim(0.06)}
        className="font-display text-[clamp(2rem,6vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-[#0A0A0A]"
      >
        {title}
      </motion.h1>
      {description && (
        <motion.p
          {...anim(0.12)}
          className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4A5568] sm:text-lg"
        >
          {description}
        </motion.p>
      )}
      {children && <motion.div {...anim(0.18)}>{children}</motion.div>}
    </div>
  );
}
