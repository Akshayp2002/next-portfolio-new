import Image from "next/image";
import Link from "next/link";
import CardSnowCap from "@/components/CardSnowCap";

const COLUMNS = [
    {
        direction: "animate-marquee-up",
        items: [
            { name: "Laravel", src: "/tech/laravel.svg" },
            { name: "TypeScript", src: "/tech/typescript.svg" },
            { name: "Next.js", src: "/tech/nextjs2.svg" },
            { name: "Tailwind CSS", src: "/tech/tailwindcss.svg" },
            { name: "Kotlin", src: "/tech/kotlin.svg" },
            { name: "OpenAI", src: "/tech/openai.svg" },
        ],
    },
    {
        direction: "animate-marquee-down",
        items: [
            { name: "PHP", src: "/tech/php.svg" },
            { name: "CodeIgniter", src: "/tech/codeigniter.png" },
            { name: "Android", src: "/tech/android.svg" },
            { name: "MySQL", src: "/tech/mysql.svg" },
            { name: "Redis", src: "/tech/redis.svg" },
            { name: "Docker", src: "/tech/docker.svg" },
            { name: "Supabase", src: "/tech/supabase.svg" },
        ],
    },
    {
        direction: "animate-marquee-up",
        items: [
            { name: "Angular", src: "/tech/angular17.svg" },
            { name: "GitHub", src: "/tech/github.svg" },
            { name: "Postman", src: "/tech/postman.svg" },
            { name: "Ollama", src: "/tech/ollama.svg" },
            { name: "Figma", src: "/tech/figma.svg" },
            { name: "VS Code", src: "/tech/vscode.svg" },
        ],
    },
];

export default function TechStackTile() {
    return (
        <div className="group w-full h-full relative overflow-hidden rounded-4xl bg-gradient-to-br from-[#f8f9fb] via-white to-[#eef2f6] dark:from-[#0d1117] dark:via-[#111827] dark:to-[#090d14] border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            <CardSnowCap tileId="techStack" variant="a" />
            {/* Subtle topographic & radial ambient depth */}
            <div
                className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-10 bg-repeat"
                style={{ backgroundImage: "url('/Topographic.svg')", backgroundSize: "240px 240px" }}
            />
            <div className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-indigo-300/25 dark:bg-indigo-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 w-56 h-56 rounded-full bg-sky-300/25 dark:bg-sky-500/10 blur-3xl" />

            {/* Top-left floating glass pill */}
            <div className="pointer-events-none absolute top-5 left-5 z-30">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/85 dark:bg-zinc-900/85 text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10 backdrop-blur-md shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                    Tech Stack
                </span>
            </div>

            {/* Tilted 3-Column Kinetic Icon Stream */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <div className="grid grid-cols-3 gap-4 w-[132%] h-[135%] -rotate-[12deg] px-2">
                    {COLUMNS.map((col, colIdx) => (
                        <div key={colIdx} className="relative h-full overflow-hidden">
                            <div className={`flex flex-col gap-4 ${col.direction} marquee-pause`}>
                                {[...col.items, ...col.items].map((item, idx) => (
                                    <div
                                        key={`${item.name}-${idx}`}
                                        title={item.name}
                                        className="w-full aspect-square rounded-[1.5rem] bg-white/95 dark:bg-zinc-900/90 border border-black/[0.05] dark:border-white/10 shadow-[0_10px_25px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_12px_25px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] flex items-center justify-center p-4 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-[12deg]"
                                    >
                                        <div className="relative w-10 h-10 sm:w-11 sm:h-11">
                                            <Image
                                                src={item.src}
                                                alt={item.name}
                                                fill
                                                className="object-contain drop-shadow-xs"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Soft edge vignette masks */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#f8f9fb] via-[#f8f9fb]/70 to-transparent dark:from-[#0d1117] dark:via-[#0d1117]/70 z-20" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#eef2f6] via-[#eef2f6]/80 to-transparent dark:from-[#090d14] dark:via-[#090d14]/80 z-20" />

            {/* Expanding Tools Link Button (Bottom Left) */}
            <Link
                href="/tools"
                aria-label="Go to tools page"
                className="group/btn absolute bottom-0 left-0 m-4 sm:m-5 z-40"
                onPointerDown={(event) => event.stopPropagation()}
                onMouseDown={(event) => event.stopPropagation()}
                onTouchStart={(event) => event.stopPropagation()}
            >
                <div className="bg-white dark:bg-[#0d1117] text-[#0d1117] dark:text-white w-10 h-10 rounded-full flex justify-start items-center ring-2 ring-gray-200 dark:ring-gray-700 hover:ring-4 hover:ring-gray-300 dark:hover:ring-gray-500 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden hover:w-[122px] shadow-[0_8px_18px_rgba(0,0,0,0.12)]">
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
                        View Tools
                    </span>
                </div>
            </Link>
        </div>
    );
}
