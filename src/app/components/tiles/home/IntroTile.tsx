"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import CardSnowCap from "@/components/CardSnowCap";

// components/tiles/home/IntroTile.tsx
export default function IntroTile() {
    const [activeBubble, setActiveBubble] = useState(0);
    const [showBubble, setShowBubble] = useState(false);

    const greeting = useMemo(() => {
        const hour = new Date().getHours();

        if (hour < 5) return "Late night building mode 🦉";
        if (hour < 12) return "Rise & build — good morning ☀️";
        if (hour < 15) return "Hope your afternoon's going great ✨";
        if (hour < 18) return "Golden hour coding vibes 🌤️";
        if (hour < 22) return "Good evening, glad you stopped by 🌙";
        return "Night owl hours — welcome! 🌌";
    }, []);

    const chatLines = useMemo(
        () => [
            `${greeting}`,
            "Turning wild ideas into real software ⚡",
            "Obsessed with clean code & tiny details 🎯",
            "Got something cool in mind? Let's talk 💬",
        ],
        [greeting]
    );

    useEffect(() => {
        let revealTimeout: number | null = null;

        const startDelay = window.setTimeout(() => {
            setShowBubble(true);
        }, 700);

        const rotateBubbles = window.setInterval(() => {
            setShowBubble(false);

            revealTimeout = window.setTimeout(() => {
                setActiveBubble((current) => (current + 1) % chatLines.length);
                setShowBubble(true);
            }, 1400);
        }, 6500);

        return () => {
            window.clearTimeout(startDelay);
            window.clearInterval(rotateBubbles);
            if (revealTimeout !== null) {
                window.clearTimeout(revealTimeout);
            }
        };
    }, [chatLines.length]);

    return (
        <div className="relative overflow-hidden flex flex-col justify-center h-full p-6 sm:px-10 lg:px-12 bg-gradient-to-br from-white via-[#fcfcfb] to-[#f4f3ef] dark:from-[#0d1117] dark:via-[#101622] dark:to-[#0d1117] border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 rounded-4xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300">
            <CardSnowCap tileId="intro" variant="a" />
            {/* Subtle ambient corner glow */}
            <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky-200/35 dark:bg-sky-500/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-amber-200/25 dark:bg-amber-500/5 blur-2xl" />

            {/* Avatar + Live Greeting Bubble */}
            <div className="relative z-10 flex items-center gap-3 sm:gap-4 mb-3">
                <div className="relative shrink-0 flex items-end justify-center">
                    <Image
                        src="/memoji.png"
                        alt="Akshay's Avatar"
                        width={64}
                        height={88}
                        priority
                        className="w-14 sm:w-16 h-auto object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)]"
                    />
                </div>

                <div className="min-h-[48px] flex items-center" aria-live="polite" aria-label="Greeting chat">
                    {showBubble ? (
                        <div className="relative w-fit max-w-[195px] sm:max-w-[260px] rounded-2xl rounded-bl-sm bg-gradient-to-br from-[#0A84FF] to-[#0066CC] px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-semibold leading-snug text-white shadow-[0_10px_24px_rgba(10,132,255,0.32)] ring-1 ring-white/25 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] animate-[modalContentIn_260ms_ease-out]">
                            <span className="break-words">{chatLines[activeBubble]}</span>
                            <svg className="pointer-events-none absolute -left-[7px] bottom-0 h-[13px] w-[13px]" viewBox="0 0 15 15" aria-hidden="true">
                                <path d="M15 0C12 5 7 11 0 14C6 14.5 11 14 15 12V0Z" fill="#0066CC" />
                            </svg>
                        </div>
                    ) : (
                        <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm bg-gradient-to-br from-[#0A84FF] to-[#0066CC] px-3.5 py-2.5 text-white shadow-[0_8px_18px_rgba(10,132,255,0.28)] ring-1 ring-white/25">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/95 animate-bounce" style={{ animationDuration: "0.9s", animationDelay: "0ms" }} />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/95 animate-bounce" style={{ animationDuration: "0.9s", animationDelay: "150ms" }} />
                            <span className="h-1.5 w-1.5 rounded-full bg-white/95 animate-bounce" style={{ animationDuration: "0.9s", animationDelay: "300ms" }} />
                        </div>
                    )}
                </div>
            </div>

            {/* Headline & Stack-Free Bio */}
            <div className="relative z-10">
                <h1 className="text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
                    I&apos;m{" "}
                    <span className="relative inline-block whitespace-nowrap z-10 font-bold text-zinc-900 dark:text-white">
                        <span className="relative z-20 font-decorative text-[19px] sm:text-[22px]">Akshay</span>
                        <Image src="/line-1.svg" alt="" width={120} height={24} aria-hidden="true" className="absolute left-0 w-full h-auto top-[-14%] -z-10 pointer-events-none" />
                    </span>
                    , a Software Developer from Kerala.
                </h1>
                <p className="mt-1.5 text-zinc-500 dark:text-zinc-400 text-xs sm:text-[14.5px] leading-relaxed max-w-[500px]">
                    I craft fast, intuitive digital products and open-source tools — turning complex problems into simple, reliable experiences people enjoy using.
                </p>
            </div>
        </div>
    );
}
