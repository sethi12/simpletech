import Link from "next/link";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const primaryButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "min-h-[44px] px-4 py-2.5 text-sm",
        md: "min-h-[48px] px-5 py-3 text-sm",
        lg: "min-h-[50px] px-6 py-3.5 text-base",
      },
      tone: {
        blue: "bg-[#2878E5] text-white hover:bg-[#3B82F6] shadow-sm shadow-[#2878E5]/25",
        navy: "bg-[#101C32] text-white hover:bg-[#142541] shadow-sm",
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
  ...props
}) {
  const classes = cn(primaryButtonVariants({ size, tone }), className);

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}
