// components/tiles/home/GitHubTile.tsx
import CardSnowCap from "@/components/CardSnowCap";

export default function GitHubTile() {
    return (
        <div className="group w-full h-full bg-gradient-to-br from-[#0d1117] via-[#121822] to-[#090c10] p-6 relative overflow-hidden flex items-center justify-center border border-white/10 dark:ring-2 dark:ring-gray-700 rounded-4xl shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
            <CardSnowCap tileId="github" variant="a" />
            {/* Subtle ambient glow */}
            <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-emerald-500/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-70" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-indigo-500/15 blur-2xl" />

            {/* Top-right handle badge */}
            <div className="pointer-events-none absolute top-4 right-4 z-20">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/10 text-zinc-200 border border-white/10 backdrop-blur-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    @Akshayp2002
                </span>
            </div>

            {/* Centered GitHub icon */}
            <div className="relative z-10 flex items-center justify-center w-full h-full">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="136"
                    width="136"
                    viewBox="-74.4 -120.90175 644.8 725.4105"
                    fill="#ffffff"
                    className="drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-6"
                    aria-hidden="true"
                >
                    <path d="M165.9 389.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2 .6-2-1.3-4.3-4.3-5.2-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 0C106.1 0 0 105.3 0 244c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5 21.3 0 42.8 2.9 62.8 8.5 0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 449.8 496 354.9 496 244 496 105.3 383.5 0 244.8 0zM97.2 344.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
                </svg>
            </div>

            {/* Expanding GitHub Button (Bottom Left) */}
            <a
                href="https://github.com/Akshayp2002"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile"
                className="group/btn absolute bottom-0 left-0 m-4 sm:m-5 z-30"
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
            >
                <div className="bg-white dark:bg-[#0d1117] text-[#0d1117] dark:text-white w-10 h-10 rounded-full flex justify-start items-center ring-2 ring-white/20 dark:ring-gray-700 hover:ring-4 hover:ring-white/35 dark:hover:ring-gray-500 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden hover:w-[116px] shadow-[0_8px_18px_rgba(0,0,0,0.25)]">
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
                        GitHub
                    </span>
                </div>
            </a>
        </div>
    );
}
