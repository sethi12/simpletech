import Link from "next/link";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const secondaryButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 active:scale-[0.98]",
  {
    variants: {
      size: {
        sm: "min-h-[44px] px-4 py-2.5 text-sm",
        md: "min-h-[48px] px-5 py-3 text-sm",
        lg: "min-h-[50px] px-6 py-3.5 text-base",
      },
      surface: {
        light:
          "border border-[#E5EAF1] bg-white text-[#101C32] hover:border-[#2878E5]/40 hover:bg-[#F4F6FA]",
        dark:
          "border border-white/25 bg-white/5 text-white hover:bg-white/10 hover:border-white/40",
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
  ...props
}) {
  const classes = cn(secondaryButtonVariants({ size, surface }), className);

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
