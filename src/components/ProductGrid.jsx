"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import ProductCategoryFilter from "./ProductCategoryFilter";
import { productCategories } from "@/data/products";

export default function ProductGrid({ products }) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const validInitial =
    initialCategory && productCategories.includes(initialCategory)
      ? initialCategory
      : "All Products";

  const [activeCategory, setActiveCategory] = useState(validInitial);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat && productCategories.includes(paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const filteredProducts =
    activeCategory === "All Products"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E2EAF5] pb-6 sm:flex-row sm:items-center">
        <ProductCategoryFilter
          categories={productCategories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <p className="text-sm text-[#4B5563]">
          Showing{" "}
          <span className="font-semibold text-[#0A0A0A]">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#E2EAF5] bg-[#F0F7FF] p-12 text-center">
          <p className="text-base font-medium text-[#0A0A0A]">
            No products found in this category.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All Products")}
            className="mt-4 text-sm font-semibold text-[#1565E8] hover:underline"
          >
            View all products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
