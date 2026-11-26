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
              "min-h-[44px] shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]",
              isActive
                ? "bg-[#101C32] text-white shadow-sm"
                : "border border-[#E5EAF1] bg-white text-[#536176] hover:border-[#2878E5]/40 hover:text-[#101C32]"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
