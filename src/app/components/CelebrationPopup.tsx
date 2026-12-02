"use client";

import { useEffect, useState } from "react";

const LANDING_PAGE_URL = "https://scheduler.devakshay.app/";
const GITHUB_URL = "https://github.com/Akshayp2002/scheduler-list-laravel";
const DISMISS_STORAGE_KEY = "scheduler-celebration-dismissed";

function formatDownloads(count: number | null): string {
    if (count === null || count < 20000) return "20K+";
    return count.toLocaleString("en-US");
}

export default function CelebrationPopup() {
    const [visible, setVisible] = useState(false);
    const [downloads, setDownloads] = useState<number | null>(null);
    const [stars, setStars] = useState<number | null>(null);

    useEffect(() => {
        try {
            if (sessionStorage.getItem(DISMISS_STORAGE_KEY) === "1") return;
        } catch {
            // Ignore storage access errors
        }

        let cancelled = false;

        fetch("/api/packagist")
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (cancelled || !data) return;
                if (typeof data.downloads === "number") {
                    setDownloads(data.downloads);
                }
                if (typeof data.stars === "number") {
                    setStars(data.stars);
                }
            })
            .catch(() => {
                // Keep fallback display
            });

        const timer = setTimeout(() => {
            if (!cancelled) setVisible(true);
        }, 450);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, []);

    const handleDismiss = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setVisible(false);
        try {
            sessionStorage.setItem(DISMISS_STORAGE_KEY, "1");
        } catch {
            // Ignore storage access errors
        }
    };

    const openLandingPage = () => {
        window.open(LANDING_PAGE_URL, "_blank", "noopener,noreferrer");
    };

    if (!visible) return null;

    const formattedCount = formatDownloads(downloads);

    return (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:top-6 sm:right-6 z-50 w-[calc(100%-2rem)] max-w-xs sm:max-w-sm celebration-drop-enter">
            <div
                role="link"
                tabIndex={0}
                onClick={openLandingPage}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLandingPage();
                    }
                }}
                className="group relative block rounded-3xl bg-white/95 dark:bg-[#0d1117]/95 backdrop-blur-md border border-gray-200/80 dark:border-gray-700/80 shadow-[0_12px_36px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.5)] p-4 pr-10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(0,0,0,0.16)] dark:hover:border-emerald-500/50 cursor-pointer overflow-hidden"
            >
                {/* Subtle celebratory glow */}
                <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-emerald-400/20 dark:bg-emerald-500/15 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-amber-300/20 dark:bg-amber-400/10 blur-2xl" />

                {/* Dismiss Button */}
                <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Dismiss milestone popup"
                    className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="relative flex items-start gap-3.5">
                    {/* Celebration Icon Badge */}
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-center shrink-0 text-xl">
                        <span aria-hidden="true">🎉</span>
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-700/50">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                {formattedCount} Downloads
                            </span>

                            {stars !== null && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200/60 dark:border-amber-700/50">
                                    <svg className="w-3 h-3 fill-amber-500 text-amber-500" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                    {stars.toLocaleString("en-US")} Stars
                                </span>
                            )}
                        </div>

                        <h3 className="text-sm font-black text-gray-900 dark:text-gray-100 tracking-tight font-decorative truncate">
                            Scheduler List for Laravel
                        </h3>

                        <p className="text-xs text-gray-500 dark:text-gray-300 mt-0.5 leading-relaxed">
                            Crossed 20K+ installs! If you like it, give it a star on GitHub.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 mt-2">
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 group-hover:underline">
                                Visit site
                                <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                                </svg>
                            </span>

                            <a
                                href={GITHUB_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400 hover:underline"
                            >
                                <svg className="w-3 h-3 fill-amber-500 text-amber-500" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                                Give a star
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
