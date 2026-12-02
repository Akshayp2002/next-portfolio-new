import Image from "next/image";
import Link from "next/link";

interface TechTileProps {
    name: string;
    description: string;
    link: string;
    image: string;
}

export default function TechTiles({ name, description, link, image }: TechTileProps) {
    return (
        <div className="group relative h-full min-h-[260px] p-6 pb-16 flex flex-col justify-start overflow-hidden transition-all duration-300">
            {/* Subtle hover glow */}
            <div className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-sky-200/25 dark:bg-sky-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Framed Icon */}
            <div className="relative z-10 w-14 h-14 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-black/[0.06] dark:border-white/10 p-2 flex items-center justify-center shadow-2xs transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-6">
                <Image
                    src={image}
                    alt={name}
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                />
            </div>

            {/* Text Content */}
            <div className="relative z-10 mt-4 text-left w-full">
                <h2 className="text-xl sm:text-2xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white">
                    {name}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-500 dark:text-zinc-300 line-clamp-3">
                    {description}
                </p>
            </div>

            {/* Expanding Visit Button (Bottom Left) */}
            <Link
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${name}`}
                className="group/btn absolute bottom-0 left-0 m-4 sm:m-5 z-20"
            >
                <div className="bg-white dark:bg-[#0d1117] text-[#0d1117] dark:text-white w-10 h-10 rounded-full flex justify-start items-center ring-2 ring-gray-200 dark:ring-gray-700 hover:ring-4 hover:ring-gray-300 dark:hover:ring-gray-500 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden hover:w-[104px] shadow-[0_8px_18px_rgba(0,0,0,0.08)]">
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
                        Visit
                    </span>
                </div>
            </Link>
        </div>
    );
}
