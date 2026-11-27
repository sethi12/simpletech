import Link from "next/link";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import MagneticButton from "./MagneticButton";

const primaryButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1565E8] focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "min-h-[44px] px-5 py-2.5 text-sm",
        md: "min-h-[48px] px-6 py-3 text-sm",
        lg: "min-h-[52px] px-7 py-3.5 text-base",
      },
      tone: {
        blue: "bg-[#1565E8] text-white hover:bg-[#0B3D91] shadow-[0_12px_30px_rgba(21,101,232,0.28)]",
        deep: "bg-[#0B3D91] text-white hover:bg-[#1565E8] shadow-[0_12px_30px_rgba(11,61,145,0.28)]",
      },
    },
    defaultVariants: {
      size: "md",
      tone: "blue",
    },
  }
);

export default function PrimaryButton({
  href,
  children,
  className,
  size,
  tone,
  type = "button",
  onClick,
  magnetic = true,
  ...props
}) {
  const classes = cn(primaryButtonVariants({ size, tone }), className);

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
