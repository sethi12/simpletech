"use client";

import { cn } from "@/lib/utils";

export default function ProductCategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
}) {
  return (
    <div
      className="no-scrollbar -mx-5 flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      role="tablist"
      aria-label="Filter products by category"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "min-h-[44px] shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1565E8]",
              isActive
                ? "bg-[#1565E8] text-white shadow-[0_8px_22px_rgba(21,101,232,0.28)]"
                : "border border-[#BFDFFF] bg-white text-[#0A0A0A] hover:border-[#1565E8] hover:bg-[#F0F7FF]"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
