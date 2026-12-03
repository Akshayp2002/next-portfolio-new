"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { isFestiveActive, subscribeSnowChange } from "@/lib/festive";

const SNOW_CHUNKS = Array.from({ length: 14 }, (_, i) => {
  const sizeClass =
    i % 4 === 0
      ? "w-3 h-2"
      : i % 2 === 0
        ? "w-2 h-1.5"
        : "w-1.5 h-1.5";
  const drift = ((i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 4)) + "px";
  return {
    left: `${6 + ((i * 6.8) % 88)}%`,
    size: sizeClass,
    delay: `${(i % 6) * 45}ms`,
    duration: `${860 + (i % 5) * 140}ms`,
    drift,
  };
});

export default function CardSnowCap({
  tileId,
  variant = "a",
}: {
  tileId: string;
  variant?: "a" | "b";
}) {
  const gradId = useId();
  const isFestive = useSyncExternalStore(
    subscribeSnowChange,
    () => isFestiveActive(),
    () => false
  );
  const [phase, setPhase] = useState<"idle" | "shedding" | "regrowing">("idle");

  useEffect(() => {
    if (!isFestive) return;

    let regrowTimer: number | undefined;
    let idleTimer: number | undefined;

    const handleShed = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail === tileId) {
        setPhase("shedding");
        window.clearTimeout(regrowTimer);
        window.clearTimeout(idleTimer);

        regrowTimer = window.setTimeout(() => {
          setPhase("regrowing");
          idleTimer = window.setTimeout(() => {
            setPhase("idle");
          }, 7200);
        }, 2200);
      }
    };

    window.addEventListener("bento-snow-shed", handleShed);
    return () => {
      window.removeEventListener("bento-snow-shed", handleShed);
      window.clearTimeout(regrowTimer);
      window.clearTimeout(idleTimer);
    };
  }, [isFestive, tileId]);

  if (!isFestive) return null;

  const pathD =
    variant === "a"
      ? "M0,0 L400,0 L400,7 C382,16 364,5 338,13 C312,21 290,6 262,12 C234,18 210,4 182,11 C154,18 128,5 96,13 C64,21 34,7 14,13 C6,15 2,11 0,9 Z"
      : "M0,0 L400,0 L400,10 C376,4 352,18 320,11 C290,5 266,17 232,10 C200,3 176,16 140,10 C108,4 82,18 48,11 C24,6 10,14 0,8 Z";

  return (
    <div
      className="pointer-events-none absolute top-0 inset-x-0 z-30 overflow-visible"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 24"
        preserveAspectRatio="none"
        className={`w-full h-4 sm:h-5 block origin-top ${
          phase === "shedding"
            ? "opacity-0 translate-y-2 scale-y-0 transition-all duration-300 ease-in"
            : phase === "regrowing"
              ? "opacity-95 translate-y-0 scale-y-100 transition-all duration-[7000ms] ease-out"
              : "opacity-95 translate-y-0 scale-y-100"
        }`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#dbeafe" />
          </linearGradient>
        </defs>
        <path d={pathD} fill={`url(#${gradId})`} />
      </svg>

      {phase === "shedding" && (
        <div className="absolute top-1 inset-x-0 h-[330px] overflow-visible">
          {SNOW_CHUNKS.map((chunk, idx) => (
            <span
              key={idx}
              style={
                {
                  left: chunk.left,
                  animationDelay: chunk.delay,
                  animationDuration: chunk.duration,
                  "--chunk-drift": chunk.drift,
                } as React.CSSProperties
              }
              className={`snow-chunk-drop absolute top-0 ${chunk.size} rounded-full bg-white dark:bg-sky-50 border border-sky-200/40`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
