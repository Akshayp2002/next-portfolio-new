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
    // [key: string]: any;
}

export default function ProjectTile({ project }: { project: Project }) {
    // Ensure image src is a valid path or fallback
    let imageSrc = project.image;
    if (!imageSrc || typeof imageSrc !== "string" || (!imageSrc.startsWith("/") && !imageSrc.startsWith("http"))) {
        imageSrc = "/tech/placeholder.svg";
    }
    return (
        <div className="flex flex-col h-full">
            <div className="flex flex-col lg:flex-row w-full p-5 sm:p-6 xl:p-7 gap-4 sm:gap-5 items-stretch overflow-hidden flex-1">
                {/* 1. Project Preview Image */}
                <div className="w-full lg:w-[46%] xl:w-1/2 h-48 sm:h-52 lg:h-full min-h-[180px] bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden flex items-center justify-center shrink-0">
                    <Image
                        src={imageSrc}
                        alt={project.name}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* 2. Content Section */}
                <div className="flex flex-col justify-between w-full flex-1 min-w-0">
                    {/* Text Content */}
                    <div>
                        <h2 className="text-base lg:text-lg xl:text-xl font-black text-gray-800 dark:text-gray-100 mb-1.5 tracking-tight font-decorative">
                            {project.name}
                        </h2>
                        <p className="text-gray-500 dark:text-gray-300 text-sm lg:text-xs xl:text-sm leading-relaxed mb-3">
                            {project.description}
                        </p>
                    </div>
                    {/* Tech Stack Icons */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        {Array.isArray(project.tech) && project.tech.map((tech: { name: string; image: string }, i: number) => (
                            <div
                                key={`${tech.name}-${i}`}
                                className="w-6 h-6 flex items-center justify-center shrink-0"
                                title={tech.name}
                            >
                                <Image
                                    src={tech.image || "/tech/placeholder.svg"}
                                    alt={tech.name}
                                    width={24}
                                    height={24}
                                    className="w-6 h-6 object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Footer Section: Action & Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 xl:px-7 py-2 rounded-b-2xl shadow-sm border-t border-gray-100 dark:border-gray-700 mt-auto bg-white dark:bg-gray-900">
                {/* Github & View Buttons */}
                <div className="flex items-center gap-2 h-10">
                    {project.view && typeof project.view === "string" && (
                        <Link href={project.view} target="_blank" rel="noopener noreferrer">
                            <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors hover:ring-4 ring-gray-200 dark:ring-gray-400 hover:transition duration-700 ease-in-out">
                                <Image src="/arrow.svg" alt="View Project" width={20} height={20} />
                            </div>
                        </Link>
                    )}
                    {project.github && typeof project.github === "string" && (
                        <Link href={project.github} className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer bg-white dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors" target="_blank" rel="noopener noreferrer">
                            <Image src="/github.svg" alt="GitHub" width={35} height={35} /> {/* View Icon Placeholder */}
                        </Link>
                    )}
                </div>
                {/* Status & Date Badges */}
                <div className="flex items-center gap-2">
                    {project.personal && (
                        <span className="px-2 bg-orange-50 dark:bg-orange-900 text-orange-700 dark:text-orange-200 rounded-full text-xs font-bold border border-orange-100/50 dark:border-orange-900/50">
                            Personal
                        </span>
                    )}
                    {project.openSource && (
                        <span className="px-2 bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-200 rounded-full text-xs font-bold border border-emerald-100/50 dark:border-emerald-900/50">
                            Open Source
                        </span>
                    )}
                    {project.workStatus === false && (
                        <span className="px-2 bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-200 rounded-full text-xs font-bold border border-red-100/50 dark:border-red-900/50 hidden md:inline-block">
                            Closed
                        </span>
                    )}
                    {project.date && (
                        <span className="text-gray-400 dark:text-gray-300 text-xs font-medium ml-2">
                            {project.date}
                        </span>
                    )}
                </div>
            </div>
        </div>

    );
}