import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-2.5 text-xs font-semibold uppercase tracking-[0.16em]",
            dark ? "text-[#3B82F6]" : "text-[#2878E5]"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-[clamp(1.625rem,5.5vw,2.125rem)] font-bold leading-[1.18] tracking-tight lg:text-4xl",
          dark ? "text-white" : "text-[#101C32]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3.5 text-[15px] leading-relaxed sm:text-base lg:mt-4 lg:text-lg",
            dark ? "text-slate-300" : "text-[#536176]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
