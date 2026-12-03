import React, { useState } from "react";
import ContactModal from "@/components/ContactModal";
import CardSnowCap from "@/components/CardSnowCap";

export default function ContactTile() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div
            className="group w-full h-full rounded-4xl bg-white dark:bg-zinc-950 border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 p-6 sm:p-8 flex flex-col relative overflow-hidden transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
        >
            <CardSnowCap tileId="contact" variant="a" />
            {/* Header */}
            <div className="relative z-40 max-w-[220px] sm:max-w-[260px]">
                <h2 className="text-[22px] sm:text-[25px] font-semibold font-decorative tracking-[-0.02em] text-[#1e1e1e] dark:text-white leading-tight">
                    Let&apos;s Connect
                </h2>
                <p className="mt-1.5 text-[14px] sm:text-[15px] leading-relaxed text-[#8a8a8a] dark:text-zinc-400">
                    Reach out for collaborations.
                </p>
            </div>

            {/* Expanding Contact Button (Bottom Left) */}
            <button
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    setIsModalOpen(true);
                }}
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                className="absolute bottom-0 left-0 m-4 sm:m-5 z-50 group/btn border-none outline-none bg-transparent p-0 cursor-pointer"
                aria-label="Contact Me"
            >
                <div className="bg-white dark:bg-[#0d1117] text-[#0d1117] dark:text-white w-10 h-10 rounded-full flex justify-start items-center ring-2 ring-gray-200 dark:ring-gray-700 hover:ring-4 hover:ring-gray-300 dark:hover:ring-gray-500 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden hover:w-[130px]">
                    {/* Icon part (always w-10 centered) */}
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
                    {/* Text part (appears on hover) */}
                    <span className="text-muted text-[13px] whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/btn:opacity-100 delay-75 pr-4 font-decorative">
                        Contact Me
                    </span>
                </div>
            </button>

            {/* Responsive 3D Envelope + Fanned Cards */}
            <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-6 lg:right-8 z-20 origin-bottom-right scale-[0.68] sm:scale-[0.86] md:scale-95 lg:scale-100 transition-transform duration-300">
                <div className="relative w-[300px] h-[170px] flex justify-center items-end">
                    {/* Soft Ambient Drop Shadows */}
                    <div className="absolute -left-6 -bottom-3 w-[110px] h-[90px] bg-black/[0.06] dark:bg-black/50 blur-2xl rounded-full" />
                    <div className="absolute -right-6 -bottom-3 w-[110px] h-[90px] bg-black/[0.06] dark:bg-black/50 blur-2xl rounded-full" />

                    {/* ENVELOPE BACK TOP FLAP (Behind cards) */}
                    <svg
                        viewBox="0 0 300 66"
                        className="absolute -top-[62px] left-0 w-[300px] h-[66px] z-0 drop-shadow-[0_-4px_12px_rgba(0,0,0,0.04)]"
                        aria-hidden="true"
                    >
                        <path
                            d="M 4 66 L 138 6 Q 150 -2 162 6 L 296 66 Z"
                            className="fill-[#f5f5f5] dark:fill-[#19191c] stroke-black/[0.06] dark:stroke-white/10"
                            strokeWidth="1"
                        />
                    </svg>

                    {/* ENVELOPE BACK INTERIOR */}
                    <div className="absolute inset-0 bg-[#ececec] dark:bg-[#0e0e10] rounded-t-[6px] rounded-b-[22px] shadow-[inset_0_14px_26px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_14px_26px_rgba(0,0,0,0.7)] border border-black/[0.04] dark:border-white/[0.06] z-0" />

                    {/* MAIL CARDS */}

                    {/* Purple Card (Back) */}
                    <div className="envelope-float-1 absolute left-[24px] bottom-[56px] z-10">
                        <div className="relative h-[126px] w-[162px] -rotate-[8deg] rounded-[16px] bg-gradient-to-br from-[#756bff] to-[#564ae8] px-4 py-3 text-white ring-1 ring-white/25 shadow-[0_10px_24px_rgba(99,88,255,0.28)] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[16px] group-hover:-translate-x-3 group-hover:-rotate-[12deg] group-hover:scale-[1.03]">
                            {/* Shimmer Sweep */}
                            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                            <div className="flex items-center justify-between text-[11px] text-white/90 font-medium tracking-tight">
                                <span className="inline-flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                                    Inbox
                                </span>
                                <span className="text-[12px] opacity-85 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125">✦</span>
                            </div>
                            {/* Mini message lines */}
                            <div className="mt-3 space-y-1.5 opacity-45">
                                <div className="h-1.5 w-16 rounded-full bg-white/80" />
                                <div className="h-1.5 w-10 rounded-full bg-white/60" />
                            </div>
                            <div className="mt-4 text-[17px] font-semibold leading-none tracking-tight">
                                New Message
                            </div>
                        </div>
                    </div>

                    {/* Reach Out Card (Middle - Theme-matched Obsidian & Emerald) */}
                    <div className="envelope-float-2 absolute left-[68px] bottom-[78px] z-20">
                        <div className="relative h-[134px] w-[176px] rotate-[3deg] rounded-[16px] bg-gradient-to-br from-[#1f242d] via-[#161b22] to-[#0d1117] px-4 py-3 text-white ring-1 ring-black/10 dark:ring-white/15 shadow-[0_14px_28px_rgba(9,12,16,0.28)] overflow-hidden transition-all duration-500 delay-75 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[26px] group-hover:-translate-x-0.5 group-hover:rotate-[5deg] group-hover:scale-[1.04]">
                            {/* Subtle Theme Glow */}
                            <div className="pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-full bg-emerald-400/20 blur-xl" />
                            {/* Shimmer Sweep */}
                            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 delay-100 ease-out group-hover:translate-x-full" />
                            <div className="relative flex items-center justify-between text-[11px] font-medium tracking-tight">
                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/25 text-[10px] font-semibold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    Reach Out
                                </span>
                                <span className="text-[13px] text-emerald-300/90 transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-125">✦</span>
                            </div>
                            {/* Mini decorative bars */}
                            <div className="relative mt-3 space-y-1.5 opacity-40">
                                <div className="h-1.5 w-20 rounded-full bg-white/80" />
                                <div className="h-1.5 w-12 rounded-full bg-white/50" />
                            </div>
                            <div className="relative mt-3.5 text-[18px] font-semibold font-decorative leading-none tracking-tight text-white">
                                Collaboration
                            </div>
                        </div>
                    </div>

                    {/* White Card (Front) */}
                    <div className="envelope-float-3 absolute right-[20px] bottom-[52px] z-30">
                        <div className="relative h-[126px] w-[162px] rotate-[10deg] rounded-[16px] bg-gradient-to-br from-white to-[#f4f4f7] px-4 py-3 text-zinc-800 shadow-[0_14px_28px_rgba(0,0,0,0.12)] border border-black/[0.06] overflow-hidden transition-all duration-500 delay-100 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-[16px] group-hover:translate-x-3 group-hover:rotate-[14deg] group-hover:scale-[1.03]">
                            {/* Shimmer Sweep */}
                            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-200/40 to-transparent transition-transform duration-700 delay-150 ease-out group-hover:translate-x-full" />
                            <div className="flex items-center justify-between text-[11px] text-zinc-500 font-medium tracking-tight">
                                <span>Say Hi!</span>
                                <div className="flex -space-x-1.5 opacity-70">
                                    <span className="h-3.5 w-3.5 rounded-full bg-zinc-800/90 ring-1 ring-white z-10" />
                                    <span className="h-3.5 w-3.5 rounded-full bg-amber-400/90 ring-1 ring-white" />
                                </div>
                            </div>
                            {/* Mini message lines */}
                            <div className="mt-3 space-y-1.5 opacity-40">
                                <div className="h-1.5 w-14 rounded-full bg-zinc-400" />
                                <div className="h-1.5 w-9 rounded-full bg-zinc-300" />
                            </div>
                            <div className="mt-4 text-[19px] font-bold leading-none text-zinc-800 tracking-tight inline-flex items-center gap-1">
                                Hi!
                                <span className="text-amber-500 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-125">✦</span>
                            </div>
                        </div>
                    </div>

                    {/* ENVELOPE FRONT POCKET FLAPS (Crisp SVG Geometry) */}
                    <div className="absolute inset-0 z-40 rounded-b-[22px] overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
                        <svg viewBox="0 0 300 170" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                            {/* Left Fold */}
                            <polygon
                                points="0,0 156,92 0,170"
                                className="fill-[#f7f7f8] dark:fill-[#1d1d21] stroke-black/[0.05] dark:stroke-white/[0.06]"
                                strokeWidth="1"
                            />
                            {/* Right Fold */}
                            <polygon
                                points="300,0 144,92 300,170"
                                className="fill-[#fafafa] dark:fill-[#212126] stroke-black/[0.05] dark:stroke-white/[0.06]"
                                strokeWidth="1"
                            />
                            {/* Bottom Fold */}
                            <path
                                d="M 0 170 L 136 74 Q 150 64 164 74 L 300 170 Z"
                                className="fill-white dark:fill-[#26262b] stroke-black/[0.06] dark:stroke-white/[0.08]"
                                strokeWidth="1"
                            />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Portal to the Contact Modal */}
            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
