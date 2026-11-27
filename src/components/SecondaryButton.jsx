import Link from "next/link";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import MagneticButton from "./MagneticButton";

const secondaryButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1565E8] focus-visible:ring-offset-2 active:scale-[0.98]",
  {
    variants: {
      size: {
        sm: "min-h-[44px] px-5 py-2.5 text-sm",
        md: "min-h-[48px] px-6 py-3 text-sm",
        lg: "min-h-[52px] px-7 py-3.5 text-base",
      },
      surface: {
        light:
          "border border-[#BFDFFF] bg-white/90 text-[#0A0A0A] backdrop-blur-md hover:border-[#1565E8] hover:bg-[#F0F7FF] shadow-[0_8px_24px_rgba(21,101,232,0.08)]",
        ice:
          "border border-[#BFDFFF] bg-[#F0F7FF] text-[#0A0A0A] hover:border-[#1565E8] hover:bg-white",
      },
    },
    defaultVariants: {
      size: "md",
      surface: "light",
    },
  }
);

export default function SecondaryButton({
  href,
  children,
  className,
  size,
  surface,
  type = "button",
  onClick,
  magnetic = true,
  ...props
}) {
  const classes = cn(secondaryButtonVariants({ size, surface }), className);

  const element = href ? (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  ) : (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );

  if (magnetic) {
    return <MagneticButton className={className?.includes("w-full") ? "w-full sm:w-auto" : ""}>{element}</MagneticButton>;
  }

  return element;
}
