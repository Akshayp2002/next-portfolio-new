import Image from "next/image";
import Link from "next/link";

interface Project {
    name: string;
    description: string;
    image: string;
    tech: { name: string; image: string }[];
    view?: string | boolean;
    github: string | boolean;
    personal?: boolean;
    openSource?: boolean;
    workStatus?: boolean;
    date?: string;
}

export default function ProjectTile({ project }: { project: Project }) {
    let imageSrc = project.image;
    if (!imageSrc || typeof imageSrc !== "string" || (!imageSrc.startsWith("/") && !imageSrc.startsWith("http"))) {
        imageSrc = "/tech/placeholder.svg";
    }

    return (
        <div className="group relative flex flex-col h-full bg-gradient-to-br from-white via-[#fcfcfb] to-[#f8f7f4] dark:from-[#0d1117] dark:via-[#101520] dark:to-[#0d1117]">
            {/* Subtle hover corner glow */}
            <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-sky-200/25 dark:bg-sky-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10 flex flex-col lg:flex-row w-full p-5 sm:p-6 xl:p-7 gap-4 sm:gap-5 items-stretch overflow-hidden flex-1">
                {/* 1. Project Preview Image */}
                <div className="w-full lg:w-[46%] xl:w-1/2 aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[185px] bg-zinc-100 dark:bg-zinc-800/80 rounded-2xl border border-black/[0.06] dark:border-white/10 overflow-hidden flex items-center justify-center shrink-0 shadow-2xs">
                    <Image
                        src={imageSrc}
                        alt={project.name}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105"
                    />
                </div>

                {/* 2. Content Section */}
                <div className="flex flex-col justify-between w-full flex-1 min-w-0">
                    <div>
                        <h2 className="text-lg sm:text-xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white mb-1.5">
                            {project.name}
                        </h2>
                        <p className="text-zinc-500 dark:text-zinc-300 text-xs sm:text-sm lg:text-xs xl:text-sm leading-relaxed mb-3">
                            {project.description}
                        </p>
                    </div>

                    {/* Tech Stack Icons */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                        {Array.isArray(project.tech) && project.tech.map((tech, i) => (
                            <div
                                key={`${tech.name}-${i}`}
                                title={tech.name}
                                className="w-7 h-7 rounded-xl bg-white dark:bg-zinc-900 border border-black/[0.06] dark:border-white/10 p-1.5 flex items-center justify-center shrink-0 shadow-2xs transition-transform duration-200 hover:scale-110"
                            >
                                <Image
                                    src={tech.image || "/tech/placeholder.svg"}
                                    alt={tech.name}
                                    width={20}
                                    height={20}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Section: Actions & Badges */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 px-5 sm:px-6 xl:px-7 py-2.5 border-t border-black/[0.05] dark:border-white/[0.06] mt-auto bg-zinc-50/70 dark:bg-zinc-900/60 backdrop-blur-xs">
                {/* GitHub & View Buttons */}
                <div
                    className="flex items-center gap-2 min-h-[36px]"
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                >
                    {project.view && typeof project.view === "string" && (
                        <Link
                            href={project.view}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.name}`}
                            className="w-9 h-9 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white rounded-full flex items-center justify-center ring-1 ring-black/10 dark:ring-white/15 hover:ring-2 hover:ring-sky-300 dark:hover:ring-sky-500/50 transition-all duration-200 hover:scale-105 shadow-2xs"
                        >
                            <svg width="16" height="16" viewBox="0 0 18.256 18.256" aria-hidden="true">
                                <g transform="translate(5.363 5.325)">
                                    <path
                                        d="M14.581,7.05,7.05,14.581"
                                        transform="translate(-7.05 -7.012)"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.6"
                                    />
                                    <path
                                        d="M10,7l5.287.037.038,5.287"
                                        transform="translate(-7.756 -7)"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.6"
                                    />
                                </g>
                            </svg>
                        </Link>
                    )}
                    {project.github && typeof project.github === "string" && (
                        <Link
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.name} GitHub repository`}
                            className="w-9 h-9 rounded-full flex items-center justify-center bg-white dark:bg-zinc-800 ring-1 ring-black/10 dark:ring-white/15 hover:ring-2 hover:ring-zinc-300 dark:hover:ring-zinc-500 transition-all duration-200 hover:scale-105 shadow-2xs p-1.5"
                        >
                            <Image src="/github.svg" alt="GitHub" width={24} height={24} className="w-full h-full object-contain" />
                        </Link>
                    )}
                </div>

                {/* Status & Date Badges */}
                <div className="flex flex-wrap items-center gap-1.5">
                    {project.personal && (
                        <span className="px-2 py-0.5 bg-orange-50 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300 rounded-full text-[11px] font-bold border border-orange-200/60 dark:border-orange-800/50">
                            Personal
                        </span>
                    )}
                    {project.openSource && (
                        <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 rounded-full text-[11px] font-bold border border-emerald-200/60 dark:border-emerald-800/50">
                            Open Source
                        </span>
                    )}
                    {project.workStatus === false && (
                        <span className="px-2 py-0.5 bg-red-50 dark:bg-red-950/70 text-red-700 dark:text-red-300 rounded-full text-[11px] font-bold border border-red-200/60 dark:border-red-800/50">
                            Closed
                        </span>
                    )}
                    {project.date && (
                        <span className="text-zinc-400 dark:text-zinc-400 text-[11px] font-medium ml-1">
                            {project.date}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
