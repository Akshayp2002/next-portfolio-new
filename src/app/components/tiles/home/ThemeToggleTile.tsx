"use client";

import { useRef } from "react";
import { useTheme } from "../../../theme-provider";
import CardSnowCap from "@/components/CardSnowCap";

const STARS = [
  { top: "16%", left: "18%", size: "w-1 h-1", delay: "0ms" },
  { top: "24%", left: "78%", size: "w-1.5 h-1.5", delay: "300ms" },
  { top: "38%", left: "12%", size: "w-1 h-1", delay: "700ms" },
  { top: "14%", left: "58%", size: "w-1 h-1", delay: "500ms" },
  { top: "48%", left: "84%", size: "w-1 h-1", delay: "900ms" },
  { top: "56%", left: "22%", size: "w-1.5 h-1.5", delay: "200ms" },
];

export default function ThemeToggleTile() {
  const { theme, toggleTheme } = useTheme();
  const tileRef = useRef<HTMLDivElement>(null);
  const isDark = theme === "dark";

  const handleToggle = () => {
    if (tileRef.current) {
      const rect = tileRef.current.getBoundingClientRect();
      toggleTheme({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    } else {
      toggleTheme();
    }
  };

  return (
    <div
      ref={tileRef}
      className={`group relative w-full h-full rounded-4xl overflow-hidden border transition-colors duration-300 flex flex-col justify-between p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] ${
        isDark
          ? "bg-gradient-to-br from-[#090d16] via-[#0f172a] to-[#0d1117] border-white/10 ring-2 ring-gray-700"
          : "bg-gradient-to-br from-[#fffaf0] via-[#fef6e4] to-[#e8f4fc] border-black/5"
      }`}
    >
      <CardSnowCap tileId="themeToggle" variant="b" />
      {/* Twinkling Stars (Dark Mode) */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        {STARS.map((star, idx) => (
          <span
            key={idx}
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            className={`absolute ${star.size} rounded-full bg-sky-200/90 animate-pulse shadow-[0_0_8px_rgba(186,230,253,0.9)]`}
          />
        ))}
      </div>

      {/* Soft Clouds / Ambient Glow (Light Mode) */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-amber-300/30 blur-2xl" />
        <div className="absolute top-12 -left-6 w-24 h-10 rounded-full bg-white/80 blur-md transition-transform duration-700 group-hover:translate-x-2" />
        <div className="absolute top-20 right-4 w-20 h-8 rounded-full bg-white/75 blur-md transition-transform duration-700 group-hover:-translate-x-2" />
      </div>

      {/* Top Status Pill */}
      <div className="relative z-10 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-sm transition-colors duration-300 ${
            isDark
              ? "bg-indigo-950/70 text-indigo-200 border-indigo-500/30"
              : "bg-white/85 text-amber-800 border-amber-200/70 shadow-2xs"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full animate-pulse ${
              isDark ? "bg-indigo-400" : "bg-amber-500"
            }`}
          />
          {isDark ? "Midnight" : "Daylight"}
        </span>
      </div>

      {/* Center Animated Sun / Moon Orb */}
      <div className="relative z-10 flex items-center justify-center my-auto">
        <button
          type="button"
          onClick={handleToggle}
          onPointerDown={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          className="relative flex items-center justify-center w-24 h-24 rounded-full cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95 focus:outline-none"
        >
          {/* Outer Aura Halo */}
          <span
            className={`absolute inset-0 rounded-full blur-xl transition-opacity duration-300 ${
              isDark
                ? "bg-indigo-500/35 scale-110"
                : "bg-amber-400/45 scale-110"
            }`}
          />

          {/* Main Celestial Body */}
          <span
            className={`relative w-20 h-20 rounded-full overflow-hidden shadow-lg transition-transform duration-300 ${
              isDark
                ? "bg-gradient-to-br from-[#818cf8] via-[#6366f1] to-[#38bdf8] shadow-[0_10px_28px_rgba(99,102,241,0.45)]"
                : "bg-gradient-to-br from-[#fbbf24] via-[#fb923c] to-[#f43f5e] shadow-[0_10px_28px_rgba(251,146,60,0.45)]"
            }`}
          >
            {/* Crescent Cutout */}
            <span
              className={`absolute -top-1 -right-1 w-14 h-14 rounded-full bg-[#0d1424] transition-transform duration-300 ease-[cubic-bezier(0.645,0.045,0.355,1)] origin-top-right ${
                isDark ? "scale-100" : "scale-0"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Bottom Segmented Switch */}
      <div
        className="relative z-20"
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label="Toggle color theme"
          onClick={handleToggle}
          className={`relative w-full h-11 rounded-full p-1 flex items-center cursor-pointer border transition-colors duration-300 ${
            isDark
              ? "bg-white/[0.07] border-white/10"
              : "bg-black/[0.06] border-black/[0.05]"
          }`}
        >
          {/* Sliding Thumb */}
          <span
            className={`absolute top-1 left-1 w-[calc(50%-4px)] h-[calc(100%-8px)] rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] shadow-sm ${
              isDark
                ? "translate-x-full bg-zinc-800 ring-1 ring-white/15"
                : "translate-x-0 bg-white ring-1 ring-black/5"
            }`}
          />

          {/* Light Option */}
          <span
            className={`relative z-10 w-1/2 flex items-center justify-center gap-1.5 text-xs font-bold transition-colors duration-200 ${
              isDark ? "text-zinc-400" : "text-zinc-900"
            }`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <circle cx="12" cy="12" r="4" />
              <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
            </svg>
            Light
          </span>

          {/* Dark Option */}
          <span
            className={`relative z-10 w-1/2 flex items-center justify-center gap-1.5 text-xs font-bold transition-colors duration-200 ${
              isDark ? "text-white" : "text-zinc-500"
            }`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
            Dark
          </span>
        </button>
      </div>
    </div>
  );
}
