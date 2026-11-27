import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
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
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1565E8]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[clamp(1.75rem,5.5vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-[#0A0A0A]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-[15px] leading-relaxed text-[#4A5568] sm:text-base lg:mt-4 lg:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
