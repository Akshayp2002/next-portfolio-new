import Image from "next/image";
import Link from "next/link";
import CardSnowCap from "@/components/CardSnowCap";

export default function BusinessPreviewTile() {
    return (
        <div className="group w-full h-full relative overflow-hidden rounded-4xl bg-gradient-to-br from-[#e6f7f0] via-[#f0fdf7] to-[#d5f3e6] dark:bg-[#0d1117] dark:from-[#0d1117] dark:via-[#0f171a] dark:to-[#0d1117] border border-emerald-900/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 transition-all duration-300">
            <CardSnowCap tileId="business" variant="b" />
            {/* Decorative ambient blobs */}
            <div className="pointer-events-none absolute -top-20 -right-16 w-[52%] aspect-square bg-emerald-300/35 dark:bg-emerald-500/10 rounded-full blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 left-[8%] w-[44%] h-[74%] bg-teal-200/45 dark:bg-teal-500/10 rounded-[50%] blur-2xl" />

            {/* Subtle top-left badge */}
            <div className="relative z-20 p-5 sm:p-6 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/85 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-700/50 backdrop-blur-sm shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    20K+ Downloads
                </span>
                <h3 className="mt-2 text-lg sm:text-xl font-black tracking-tight font-decorative text-emerald-950 dark:text-white leading-tight">
                    Scheduler List
                </h3>
                <p className="text-xs font-medium text-emerald-800/75 dark:text-zinc-400 mt-0.5">
                    Laravel Task Dashboard
                </p>
            </div>

            {/* Tilted App Preview Frame */}
            <div className="absolute top-[24%] sm:top-[18%] right-[-8%] sm:right-[-4%] w-[72%] sm:w-[66%] aspect-[16/10] -rotate-[14deg] sm:-rotate-[20deg] rounded-2xl sm:rounded-3xl bg-white dark:bg-zinc-900 p-1.5 ring-1 ring-black/10 dark:ring-white/15 shadow-[0_22px_44px_rgba(6,78,59,0.18)] dark:shadow-[0_22px_44px_rgba(0,0,0,0.65)] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-[16deg] group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
                <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-900">
                    <Image
                        src="/projects/scheduler.png"
                        alt="Scheduler List for Laravel preview"
                        fill
                        className="object-cover object-top"
                        quality={100}
                        unoptimized
                    />
                </div>
            </div>

            {/* Expanding Projects Link Button (Bottom Left) */}
            <Link
                href="/projects"
                aria-label="Go to projects page"
                className="group/btn absolute bottom-0 left-0 m-4 sm:m-5 z-30"
                onPointerDown={(event) => event.stopPropagation()}
                onMouseDown={(event) => event.stopPropagation()}
                onTouchStart={(event) => event.stopPropagation()}
            >
                <div className="bg-white dark:bg-[#0d1117] text-[#0d1117] dark:text-white w-10 h-10 rounded-full flex justify-start items-center ring-2 ring-emerald-200/80 dark:ring-gray-700 hover:ring-4 hover:ring-emerald-300 dark:hover:ring-gray-500 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden hover:w-[138px] shadow-[0_8px_18px_rgba(0,0,0,0.12)]">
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
                    <span className="text-[13px] whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/btn:opacity-100 delay-75 pr-4 font-decorative">
                        View Projects
                    </span>
                </div>
            </Link>
        </div>
    );
}
