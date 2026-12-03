"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import CardSnowCap from "@/components/CardSnowCap";

type SocialSlide = {
	id: "instagram" | "linkedin";
	label: string;
	handle: string;
	bgClass: string;
	iconSrc: string;
	url: string;
};

const INSTAGRAM_URL = "https://www.instagram.com/aks.haay_";
const LINKEDIN_URL = "https://www.linkedin.com/in/dev-akshay-p";

const SLIDES: SocialSlide[] = [
	{
		id: "instagram",
		label: "Instagram",
		handle: "@aks.haay_",
		bgClass: "bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045]",
		iconSrc: "/tech/instagram.svg",
		url: INSTAGRAM_URL,
	},
	{
		id: "linkedin",
		label: "LinkedIn",
		handle: "dev-akshay-p",
		bgClass: "bg-gradient-to-br from-[#0A66C2] to-[#004182]",
		iconSrc: "/tech/linkedin.svg",
		url: LINKEDIN_URL,
	},
];

export default function SocialTile() {
	const [activeIndex, setActiveIndex] = useState(0);

	useEffect(() => {
		const interval = window.setInterval(() => {
			setActiveIndex((prev) => (prev + 1) % SLIDES.length);
		}, 3800);

		return () => window.clearInterval(interval);
	}, []);

	return (
		<div className="group w-full h-full relative overflow-hidden rounded-4xl border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300">
			<CardSnowCap tileId="instagram" variant="b" />
			{SLIDES.map((slide, index) => {
				const isActive = activeIndex === index;

				return (
					<div
						key={slide.id}
						className={`absolute inset-0 flex flex-col items-center justify-center transition-[opacity,transform,background-color] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${slide.bgClass} dark:from-[#0d1117] dark:to-[#111827] ${isActive ? "opacity-100 scale-100 pointer-events-auto z-10" : "opacity-0 scale-[0.98] pointer-events-none z-0"}`}
						aria-hidden={!isActive}
					>
						<a
							href={slide.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`Open ${slide.label}`}
							onPointerDown={(e) => e.stopPropagation()}
							onMouseDown={(e) => e.stopPropagation()}
							onTouchStart={(e) => e.stopPropagation()}
							className="w-24 h-24 rounded-full bg-white/15 backdrop-blur-xs border border-white/30 flex items-center justify-center shadow-[0_12px_35px_rgba(0,0,0,0.2)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:bg-white/25"
						>
							<Image
								src={slide.iconSrc}
								alt={slide.label}
								width={46}
								height={46}
								className="w-12 h-12 object-contain"
								priority
							/>
						</a>

						<span className="mt-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/20 dark:bg-white/10 text-white/95 backdrop-blur-xs">
							{slide.handle}
						</span>
					</div>
				);
			})}

			<div
				className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20"
				onPointerDown={(e) => e.stopPropagation()}
				onMouseDown={(e) => e.stopPropagation()}
				onTouchStart={(e) => e.stopPropagation()}
			>
				{SLIDES.map((slide, index) => (
					<button
						key={`${slide.id}-dot`}
						type="button"
						aria-label={`Show ${slide.label}`}
						onClick={() => setActiveIndex(index)}
						className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === index ? "w-6 bg-white/95" : "w-2 bg-white/50 hover:bg-white/75"}`}
					/>
				))}
			</div>
		</div>
	);
}
