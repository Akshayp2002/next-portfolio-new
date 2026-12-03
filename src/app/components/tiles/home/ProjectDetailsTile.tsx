import Image from "next/image";
import Link from "next/link";
import CardSnowCap from "@/components/CardSnowCap";

export default function ProjectDetailsTile() {
	return (
		<div className="group w-full h-full relative overflow-hidden rounded-4xl bg-gradient-to-br from-[#e0f2fe] via-[#f0f9ff] to-[#dbeafe] dark:from-[#0d1117] dark:via-[#0f1726] dark:to-[#0d1117] border border-sky-900/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 transition-all duration-300">
			<CardSnowCap tileId="portrait" variant="b" />
			{/* Decorative ambient blobs */}
			<div className="pointer-events-none absolute -top-16 -right-16 w-[80%] h-[42%] bg-sky-300/35 dark:bg-sky-500/10 rounded-full blur-2xl" />
			<div className="pointer-events-none absolute -bottom-16 -left-14 w-[75%] h-[42%] bg-cyan-200/45 dark:bg-cyan-500/10 rounded-full blur-2xl" />

			{/* Top-left App Badge & Title */}
			<div className="relative z-30 p-6 pointer-events-none">
				<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/85 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200/80 dark:border-sky-700/50 backdrop-blur-sm shadow-xs">
					<svg className="w-3 h-3 text-sky-600 dark:text-sky-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
					</svg>
					100% Offline
				</span>
				<h3 className="mt-2.5 text-xl font-black tracking-tight font-decorative text-sky-950 dark:text-white leading-tight">
					Call Blocker
				</h3>
				<p className="text-xs font-medium text-sky-800/75 dark:text-zinc-400 mt-0.5">
					Android Spam Shield
				</p>
			</div>

			{/* Peeking Second Phone Mockup (Clean gap next to main phone) */}
			<div className="pointer-events-none absolute top-[19%] left-[91%] sm:left-[93%] w-[68%] aspect-[9/19.5] -rotate-[20deg] rounded-[1.8rem] bg-zinc-900/85 p-[2px] shadow-[0_18px_36px_rgba(3,105,161,0.16)] dark:shadow-[0_18px_36px_rgba(0,0,0,0.6)] ring-1 ring-black/10 dark:ring-white/15 z-10 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-[15deg] group-hover:translate-x-1 group-hover:-translate-y-1.5">
				<div className="w-full h-full relative rounded-[1.68rem] overflow-hidden bg-white">
					<Image
						src="/projects/call-blocker-list.png"
						alt="Call Blocker block list screen preview"
						fill
						quality={100}
						unoptimized
						className="object-cover object-top"
					/>
				</div>
			</div>

			{/* Main Tilted Phone Mockup */}
			<div className="absolute top-[31%] left-[19%] sm:left-[21%] w-[68%] aspect-[9/19.5] -rotate-[20deg] rounded-[1.8rem] bg-zinc-900/90 p-[2px] shadow-[0_24px_48px_rgba(3,105,161,0.22)] dark:shadow-[0_24px_48px_rgba(0,0,0,0.7)] ring-1 ring-black/10 dark:ring-white/15 z-20 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-[15deg] group-hover:-translate-y-2 group-hover:scale-[1.03]">
				<div className="w-full h-full relative rounded-[1.68rem] overflow-hidden bg-white">
					<Image
						src="/projects/call-blocker-app.png"
						alt="Call Blocker Android app preview"
						fill
						quality={100}
						unoptimized
						className="object-cover object-top"
					/>
				</div>
			</div>

			{/* Expanding Projects Link Button (Bottom Left) */}
			<Link
				href="/projects"
				aria-label="Go to projects page"
				className="group/btn absolute bottom-0 left-0 m-4 sm:m-5 z-40"
				onPointerDown={(event) => event.stopPropagation()}
				onMouseDown={(event) => event.stopPropagation()}
				onTouchStart={(event) => event.stopPropagation()}
			>
				<div className="bg-white dark:bg-[#0d1117] text-[#0d1117] dark:text-white w-10 h-10 rounded-full flex justify-start items-center ring-2 ring-sky-200/80 dark:ring-gray-700 hover:ring-4 hover:ring-sky-300 dark:hover:ring-gray-500 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden hover:w-[138px] shadow-[0_8px_18px_rgba(0,0,0,0.12)]">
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
