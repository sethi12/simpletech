import { cn } from "@/lib/utils";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  compactMobile = false,
  className,
}) {
  return (
    <div
      className={cn(
        "group rounded-2xl border border-[#E5EAF1] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2878E5]/30 hover:shadow-lg hover:shadow-[#101C32]/5",
        compactMobile ? "p-4 sm:p-5 lg:p-6" : "p-5 sm:p-6",
        className
      )}
    >
      {Icon && (
        <div
          className={cn(
            "inline-flex items-center justify-center rounded-xl bg-[#F4F6FA] text-[#2878E5] transition-colors group-hover:bg-[#2878E5] group-hover:text-white",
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
          "font-semibold text-[#101C32]",
          compactMobile ? "text-sm leading-snug lg:text-lg" : "text-lg"
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "leading-relaxed text-[#536176]",
          compactMobile
            ? "mt-1.5 text-xs lg:mt-2 lg:text-sm"
            : "mt-2 text-sm"
        )}
      >
        {description}
      </p>
    </div>
  );
}
