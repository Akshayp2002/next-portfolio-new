"use client";

import Link from "next/link";
import CardSnowCap from "@/components/CardSnowCap";

export default function BlogTile() {
  return (
    <div className="group relative w-full h-full rounded-4xl bg-gradient-to-br from-[#faf8f5] via-[#f6f6f7] to-[#efede8] dark:from-zinc-900 dark:via-[#0d1117] dark:to-zinc-950 border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 shadow-[0_18px_35px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_18px_35px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden p-6 sm:p-8 flex flex-col justify-between transition-all duration-300">
      <CardSnowCap tileId="blog" variant="b" />
      {/* Subtle ambient glow & concentric arcs */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-200/30 dark:bg-indigo-500/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 right-[-20px] w-[340px] h-[340px] border border-black/[0.04] dark:border-white/[0.04] rounded-full" />
      <div className="pointer-events-none absolute -bottom-20 right-[10px] w-[250px] h-[250px] border border-black/[0.05] dark:border-white/[0.05] rounded-full" />

      {/* Header Content */}
      <div className="relative z-20 max-w-[240px] sm:max-w-[275px]">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/80 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-black/[0.06] dark:border-white/10 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          Journal &amp; Notes
        </span>

        <h2 className="mt-2.5 text-2xl sm:text-[30px] leading-[1.1] font-normal tracking-[-0.03em] text-zinc-900 dark:text-white font-decorative">
          Notes &amp; explorations
        </h2>

        <p className="mt-1.5 text-xs sm:text-[13.5px] leading-relaxed text-zinc-500 dark:text-zinc-400">
          Curated thoughts, experiments &amp; discoveries.
        </p>

        {/* Subtle topic tags (hidden on very small heights if needed, visible on sm+) */}
        <div className="hidden sm:flex flex-wrap items-center gap-1.5 mt-3">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300">
            Engineering
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300">
            UI Craft
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300">
            Deep Dives
          </span>
        </div>
      </div>

      {/* Right / Bottom-Right Layered Editorial Cards */}
      <div className="pointer-events-none absolute bottom-3 right-4 sm:bottom-5 sm:right-6 z-10 origin-bottom-right scale-[0.88] sm:scale-[0.95] md:scale-100 transition-transform duration-300">
        <div className="relative w-[240px] h-[175px]">
          {/* Back Note Card */}
          <div className="absolute right-6 bottom-6 w-[185px] h-[128px] rounded-2xl bg-white/85 dark:bg-zinc-800/90 border border-black/[0.06] dark:border-white/10 shadow-[0_12px_28px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.45)] p-3.5 -rotate-[7deg] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-[11deg] group-hover:-translate-x-3 group-hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/60 dark:border-indigo-700/40 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M16 18L22 12L16 6" stroke="#4f46e5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 6L2 12L8 18" stroke="#4f46e5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-[10px] font-semibold text-zinc-400">Draft #12</span>
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-24 rounded-full bg-zinc-200 dark:bg-zinc-700" />
              <div className="h-1.5 w-32 rounded-full bg-zinc-100 dark:bg-zinc-700/60" />
              <div className="h-1.5 w-20 rounded-full bg-zinc-100 dark:bg-zinc-700/60" />
            </div>
          </div>

          {/* Front Featured Note Card */}
          <div className="absolute right-0 bottom-0 w-[198px] h-[132px] rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.07] dark:border-white/10 shadow-[0_16px_34px_rgba(0,0,0,0.1)] dark:shadow-[0_16px_34px_rgba(0,0,0,0.6)] p-4 rotate-[4deg] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-[2deg] group-hover:-translate-y-2.5 group-hover:scale-[1.03] overflow-hidden">
            {/* Subtle shimmer */}
            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-100/40 dark:via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-700/40">
                ✦ Featured
              </span>
              <div className="w-6 h-6 rounded-full bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="8.2" stroke="#f26a21" strokeWidth="2" />
                  <path d="M3.8 12H20.2" stroke="#f26a21" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M12 3.8C14.3 6.1 15.6 9.01 15.6 12C15.6 14.99 14.3 17.9 12 20.2" stroke="#f26a21" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <div className="mt-2.5 text-[13px] font-bold text-zinc-900 dark:text-zinc-100 leading-snug font-decorative">
              Architecture &amp; Dev Logs
            </div>

            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-28 rounded-full bg-zinc-200/80 dark:bg-zinc-700" />
              <div className="h-1.5 w-20 rounded-full bg-zinc-100 dark:bg-zinc-800" />
            </div>
          </div>

          {/* Floating Terminal Accent */}
          <div className="absolute -left-5 bottom-3 w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/90 border border-emerald-200/70 dark:border-emerald-700/50 shadow-md flex items-center justify-center -rotate-[10deg] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M4 17L10 11L4 5" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 19H20" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* Expanding Read Blog Button (Bottom Left) */}
      <Link
        href="/blog"
        aria-label="Read Blog"
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        className="absolute bottom-0 left-0 m-4 sm:m-5 z-50 group/btn"
      >
        <div className="bg-white dark:bg-zinc-800 text-black dark:text-white w-10 h-10 rounded-full flex justify-start items-center ring-2 ring-black/5 dark:ring-white/10 hover:ring-4 hover:ring-black/10 dark:hover:ring-white/20 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden hover:w-[130px] shadow-sm">
          <div className="min-w-[40px] h-full flex justify-center items-center">
            <svg id="Arrow.7" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 18.256 18.256">
              <g id="Group_7" data-name="Group 7" transform="translate(5.363 5.325)">
                <path
                  id="Path_10"
                  data-name="Path 10"
                  d="M14.581,7.05,7.05,14.581"
                  transform="translate(-7.05 -7.012)"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
                <path
                  id="Path_11"
                  data-name="Path 11"
                  d="M10,7l5.287.037.038,5.287"
                  transform="translate(-7.756 -7)"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </g>
              <path id="Path_12" data-name="Path 12" d="M0,0H18.256V18.256H0Z" fill="none" />
            </svg>
          </div>
          <span className="text-[13px] font-medium whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/btn:opacity-100 delay-75 pr-4 font-decorative">
            Read Blog
          </span>
        </div>
      </Link>
    </div>
  );
}
