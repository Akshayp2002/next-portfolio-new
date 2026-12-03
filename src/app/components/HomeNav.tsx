"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import ContactModal from "@/components/ContactModal";
import {
    isFestiveSeason,
    isSnowDisabled,
    subscribeSnowChange,
    toggleSnowDisabled,
} from "@/lib/festive";

const baseLinks = ["Home", "About", "Tools", "Projects", "Blog"];

export default function HomeNav() {
    const pathname = usePathname();
    const [isContactOpen, setIsContactOpen] = useState(false);

    const showSnowToggle = useSyncExternalStore(
        subscribeSnowChange,
        () => isFestiveSeason(),
        () => false
    );
    const snowOff = useSyncExternalStore(
        subscribeSnowChange,
        () => isSnowDisabled(),
        () => false
    );

    const links = pathname.startsWith("/testimonies")
        ? [...baseLinks, "Testimonies"]
        : baseLinks;

    const findIndex = () => {
        const index = links.findIndex((link) => {
            const url = `/${link.toLowerCase()}`;
            return pathname === url || pathname.startsWith(`${url}/`);
        });
        return index === -1 ? 0 : index;
    };

    const activeIndex = findIndex();
    const isExpanded = links.length > 5;

    return (
        <header className="relative flex flex-col items-center w-full py-3 sm:py-1 overflow-x-hidden">
            {/* 1. SVG Logo - Top on mobile, Absolute Left on desktop */}
            <div className="flex items-center select-none mb-3 sm:mb-0 sm:absolute sm:left-0 sm:top-1/2 sm:-translate-y-1/2">
                <Link
                    href="/home"
                    className="transition-transform duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer"
                >
                    <Image
                        src="/logo.svg"
                        alt="Akshay Logo"
                        width={170}
                        height={100}
                        priority
                        className="w-[132px] sm:w-[140px] h-auto"
                    />
                </Link>
            </div>

            {/* Mobile / Tablet Snow Toggle (visible < lg during Dec-Jan) */}
            {showSnowToggle && (
                <button
                    type="button"
                    onClick={() => toggleSnowDisabled()}
                    title={snowOff ? "Enable snow effect" : "Disable snow effect"}
                    aria-label={snowOff ? "Enable snow effect" : "Disable snow effect"}
                    className="lg:hidden absolute right-1 top-3.5 sm:top-1/2 sm:-translate-y-1/2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/80 dark:bg-[#0d1117]/80 text-zinc-700 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10 backdrop-blur-md shadow-2xs active:scale-95 transition-all cursor-pointer z-20"
                >
                    <span aria-hidden="true">❄️</span>
                    <span>{snowOff ? "Off" : "On"}</span>
                </button>
            )}

            {/* 2. Centered Glassmorphic Pill Menu */}
            <nav
                aria-label="Primary navigation"
                className="w-full flex justify-center items-center sm:h-20 px-1 sm:px-0"
            >
                <ul
                    className="nav-snow-cap relative grid items-center p-1.5 rounded-full w-full mx-auto bg-white/75 dark:bg-[#0d1117]/80 backdrop-blur-md border border-black/[0.06] dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-300 overflow-hidden"
                    style={{
                        gridTemplateColumns: `repeat(${links.length}, minmax(0, 1fr))`,
                        maxWidth: isExpanded ? "540px" : "420px",
                    }}
                >
                    {/* Wavy Accumulated Snow Drift on Nav (visible only during festive season) */}
                    <svg
                        viewBox="0 0 420 14"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="hidden [.festive-season_&]:block pointer-events-none absolute top-0 inset-x-0 w-full h-3 z-20 opacity-95"
                    >
                        <path
                            d="M0,0 L420,0 L420,5 C385,12 355,3 315,7 C275,11 245,4 205,8 C165,12 135,3 95,7 C55,11 25,4 0,6 Z"
                            className="fill-white dark:fill-sky-100/80"
                        />
                    </svg>
                    {/* Spring-animated active pill */}
                    <div
                        className="absolute left-1.5 top-1.5 h-[calc(100%-0.75rem)] rounded-full bg-white dark:bg-[#1a2230] ring-1 ring-black/[0.05] dark:ring-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.08)] z-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                        style={{
                            width: `calc((100% - 0.75rem) / ${links.length})`,
                            transform: `translateX(${activeIndex * 100}%)`,
                        }}
                    />
                    {links.map((link) => {
                        const url = `/${link.toLowerCase()}`;
                        const isActive = pathname === url || pathname.startsWith(`${url}/`);

                        return (
                            <li key={link} className="relative z-10 w-full">
                                <Link
                                    href={url}
                                    className={`block w-full text-center rounded-full px-1 py-2 font-semibold transition-colors duration-200 truncate ${
                                        isExpanded
                                            ? "text-[9px] sm:text-[11px] md:text-sm"
                                            : "text-xs sm:text-sm"
                                    } ${
                                        isActive
                                            ? "text-zinc-900 dark:text-white"
                                            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                                    }`}
                                >
                                    {link}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* 3. Right-side Interactive Status Pill + Snow Toggle (Desktop) */}
            <div className="hidden lg:flex flex-col items-end gap-1.5 absolute right-0 top-1/2 -translate-y-1/2">
                <button
                    type="button"
                    onClick={() => setIsContactOpen(true)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/75 dark:bg-[#0d1117]/80 text-zinc-700 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10 backdrop-blur-md shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:border-emerald-300 dark:hover:border-emerald-500/40 hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer"
                >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Open to collabs
                </button>

                {showSnowToggle && (
                    <button
                        type="button"
                        onClick={() => toggleSnowDisabled()}
                        title={snowOff ? "Enable snow effect" : "Disable snow effect"}
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/70 dark:bg-[#0d1117]/75 text-zinc-600 dark:text-zinc-300 border border-black/[0.06] dark:border-white/10 backdrop-blur-md hover:border-sky-300 dark:hover:border-sky-500/40 hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer"
                    >
                        <span aria-hidden="true">❄️</span>
                        {snowOff ? "Snow Off" : "Snow On"}
                    </button>
                )}
            </div>

            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </header>
    );
}
