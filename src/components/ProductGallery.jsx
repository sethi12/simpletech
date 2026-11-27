"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { cn } from "@/lib/utils";

export default function ProductGallery({ images = [], productName }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="overflow-hidden rounded-3xl border border-[#BFDFFF] bg-[#F0F7FF] shadow-[0_20px_50px_rgba(21,101,232,0.08)]">
        <Swiper
          modules={[Navigation, Pagination, Keyboard]}
          spaceBetween={16}
          slidesPerView={1}
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          className="aspect-[4/3] w-full"
        >
          {images.map((src, idx) => (
            <SwiperSlide key={`${src}-${idx}`}>
              <img
                src={src}
                alt={`${productName} — view ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {images.length > 1 && (
        <div className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-1">
          {images.map((src, idx) => (
            <button
              key={`thumb-${src}-${idx}`}
              type="button"
              onClick={() => swiperInstance?.slideTo(idx)}
              aria-label={`View image ${idx + 1} of ${productName}`}
              className={cn(
                "min-h-[44px] shrink-0 overflow-hidden rounded-2xl border-2 bg-[#F0F7FF] transition-all",
                activeIndex === idx
                  ? "border-[#1565E8] ring-2 ring-[#1565E8]/25"
                  : "border-[#BFDFFF] opacity-75 hover:opacity-100"
              )}
            >
              <img
                src={src}
                alt=""
                className="h-14 w-20 object-cover sm:h-16"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
