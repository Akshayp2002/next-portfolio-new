"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { isFestiveActive, subscribeSnowChange } from "@/lib/festive";

// Reduced to 22 lightweight flakes without expensive box-shadows for 60/120fps
const SNOWFLAKES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 4.6 + (i % 4) * 2.5) % 100}%`,
  size: i % 4 === 0 ? 6 : i % 2 === 0 ? 4 : 3,
  duration: `${9 + (i % 6) * 2.2}s`,
  delay: `${-((i * 1.4) % 12)}s`,
  opacity: i % 3 === 0 ? 0.9 : i % 2 === 0 ? 0.72 : 0.52,
  drift: i % 2 === 0 ? "18px" : "-18px",
}));

const LIGHT_COLORS = [
  "bg-amber-300",
  "bg-rose-400",
  "bg-emerald-400",
  "bg-sky-300",
];

const LIGHTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  colorClass: LIGHT_COLORS[i % LIGHT_COLORS.length],
  delay: `${(i % 4) * 0.45}s`,
  drop: i % 2 === 0 ? "mt-1" : "mt-2.5",
}));

function InteractiveSnowman({
  scale = 1,
  scarfColor = "#e11d48",
  scarfTailColor = "#be123c",
}: {
  scale?: number;
  scarfColor?: string;
  scarfTailColor?: string;
}) {
  const [crushed, setCrushed] = useState(false);

  const handleClick = () => {
    if (crushed) return;
    setCrushed(true);
    window.setTimeout(() => {
      setCrushed(false);
    }, 2800);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title="Click snowman"
      aria-label="Interactive snowman"
      className="pointer-events-auto relative cursor-pointer select-none focus:outline-none group"
    >
      {crushed && (
        <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
          <span className="snowman-puff-left absolute left-4 bottom-6 w-2.5 h-2.5 rounded-full bg-white" />
          <span className="snowman-puff-right absolute right-4 bottom-6 w-2.5 h-2.5 rounded-full bg-white" />
          <span className="snowman-puff-up absolute left-1/2 -translate-x-1/2 bottom-10 w-2 h-2 rounded-full bg-sky-100" />
        </div>
      )}

      <svg
        width={Math.round(68 * scale)}
        height={Math.round(84 * scale)}
        viewBox="0 0 78 92"
        fill="none"
        className="overflow-visible transition-transform duration-200 group-hover:scale-105"
      >
        <g
          className="transition-transform duration-300 ease-out"
          style={{
            transformOrigin: "39px 84px",
            transform: crushed ? "scaleY(0.55) scaleX(1.25)" : "scale(1)",
          }}
        >
          <circle cx="39" cy="68" r="19" className="fill-white stroke-sky-200 dark:fill-slate-100 dark:stroke-slate-300" strokeWidth="1.5" />
          <circle cx="39" cy="63" r="1.8" fill="#1e293b" />
          <circle cx="39" cy="71" r="1.8" fill="#1e293b" />
          <path d="M22 57 L8 46 M13 50 L10 43" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
          <path d="M56 57 L70 46 M65 50 L68 43" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g
          className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.2,0.64,1)]"
          style={{
            transformOrigin: "39px 44px",
            transform: crushed
              ? "translate(16px, 32px) rotate(58deg)"
              : "translate(0px, 0px) rotate(0deg)",
          }}
        >
          <circle cx="39" cy="40" r="13" className="fill-white stroke-sky-200 dark:fill-slate-100 dark:stroke-slate-300" strokeWidth="1.5" />
          <rect x="27" y="49" width="24" height="5" rx="2.5" fill={scarfColor} />
          <path d="M44 53 L49 65 L43 65 Z" fill={scarfTailColor} />
          <circle cx="34.5" cy="37" r="1.6" fill="#0f172a" />
          <circle cx="43.5" cy="37" r="1.6" fill="#0f172a" />
          <polygon points="39,39 48,41 39,43" fill="#f97316" />
          <path d="M35 44.5 Q39 47.5 43 44.5" stroke="#0f172a" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </g>

        <g
          className="transition-transform duration-500 ease-out"
          style={{
            transformOrigin: "39px 25px",
            transform: crushed
              ? "translate(-22px, 50px) rotate(-65deg)"
              : "translate(0px, 0px) rotate(0deg)",
          }}
        >
          <rect x="24" y="27" width="30" height="3.5" rx="1.75" fill="#1e293b" />
          <rect x="29" y="14" width="20" height="14" rx="2" fill="#1e293b" />
          <rect x="29" y="24" width="20" height="3" fill={scarfColor} />
        </g>
      </svg>
    </button>
  );
}

export default function FestiveDecor() {
  const active = useSyncExternalStore(
    subscribeSnowChange,
    () => isFestiveActive(),
    () => false
  );

  useEffect(() => {
    if (active) {
      document.documentElement.classList.add("festive-season");
    } else {
      document.documentElement.classList.remove("festive-season");
    }
    return () => {
      document.documentElement.classList.remove("festive-season");
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      style={{ contain: "layout style paint" }}
      aria-hidden="true"
    >
      {/* 1. Top String Fairy Lights */}
      <div className="absolute top-0 inset-x-0 flex items-start justify-between px-2 sm:px-6">
        <div className="absolute top-0 inset-x-0 h-[1px] bg-sky-900/20 dark:bg-white/15" />
        {LIGHTS.map((bulb) => (
          <div key={bulb.id} className={`flex flex-col items-center ${bulb.drop}`}>
            <span className="w-[1px] h-1.5 bg-sky-900/30 dark:bg-white/25" />
            <span
              style={{ animationDelay: bulb.delay }}
              className={`w-2.5 h-3 rounded-full animate-twinkle ${bulb.colorClass}`}
            />
          </div>
        ))}
      </div>

      {/* 2. Lightweight Falling Snowflakes */}
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--snow-drift": flake.drift,
            } as React.CSSProperties
          }
          className="snow-flake absolute -top-4 rounded-full bg-white border border-sky-200/40"
        />
      ))}

      {/* 3. Simple, Realistic Single-Layer Uneven Snowbank + Interactive Snowmen */}
      <div className="fixed bottom-0 inset-x-0 z-40">
        <svg
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-14 block"
        >
          <defs>
            <linearGradient id="simpleSnowDrift" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
          </defs>
          <path
            d="M0,42 C110,16 210,54 335,34 C465,12 560,50 695,30 C835,10 945,52 1085,28 C1215,6 1330,44 1440,24 L1440,76 L0,76 Z"
            fill="url(#simpleSnowDrift)"
          />
        </svg>

        <div className="absolute bottom-1 left-4 sm:left-8">
          <InteractiveSnowman scale={0.92} scarfColor="#e11d48" scarfTailColor="#be123c" />
        </div>

        <div className="hidden md:block absolute bottom-1.5 left-[24%]">
          <InteractiveSnowman scale={0.62} scarfColor="#0284c7" scarfTailColor="#0369a1" />
        </div>

        <div className="hidden lg:block absolute bottom-1 left-[52%]">
          <InteractiveSnowman scale={0.78} scarfColor="#d97706" scarfTailColor="#b45309" />
        </div>

        <div className="hidden xl:block absolute bottom-1.5 right-[24%]">
          <InteractiveSnowman scale={0.56} scarfColor="#7c3aed" scarfTailColor="#6d28d9" />
        </div>

        <div className="absolute bottom-1 right-4 sm:right-10">
          <InteractiveSnowman scale={0.72} scarfColor="#059669" scarfTailColor="#047857" />
        </div>
      </div>
    </div>
  );
}
