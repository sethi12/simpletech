import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function IndustryCard({ industry }) {
  return (
    <Link
      href={industry.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5EAF1] bg-[#101C32] transition-all duration-200 hover:-translate-y-1 hover:border-[#2878E5]/35 hover:shadow-xl hover:shadow-[#101C32]/10 lg:bg-white"
    >
      {/* Mobile: Image Background with Dark Gradient Overlay */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101C32] lg:bg-[#F4F6FA]">
        <img
          src={industry.image}
          alt={industry.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Mobile-only gradient & overlay content */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101C32]/95 via-[#101C32]/55 to-[#101C32]/15 lg:hidden"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 lg:hidden">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white">{industry.title}</h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-200">
              {industry.description}
            </p>
          </div>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-[#2878E5]">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Desktop Content (Preserved) */}
      <div className="hidden flex-1 flex-col p-6 lg:flex">
        <h3 className="text-lg font-semibold text-[#101C32] transition-colors group-hover:text-[#2878E5]">
          {industry.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#536176]">
          {industry.description}
        </p>
        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2878E5]">
          <span>Learn More</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
