"use client";

import Image from "next/image";
import MapComponent from "./MapComponent";
import CardSnowCap from "@/components/CardSnowCap";

export default function MapTile() {
    return (
        <div className="group w-full h-full relative overflow-hidden rounded-4xl border border-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] bg-[#e0f2f1] dark:bg-[#0d1117] dark:border-transparent dark:ring-2 dark:ring-gray-700 cursor-grab active:cursor-grabbing">
            <CardSnowCap tileId="mapView" variant="a" />
            <MapComponent />

            <div className="absolute inset-0 z-10 pointer-events-none dark:bg-[#0d1117]/40" />

            {/* Location Pill (Bottom Left) */}
            <div className="pointer-events-none absolute bottom-4 left-4 z-20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-[#0d1117]/90 text-zinc-800 dark:text-zinc-100 border border-black/5 dark:border-white/10 backdrop-blur-md shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Kerala, India
                </span>
            </div>

            <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
                <div className="pointer-events-auto relative w-[112px] h-[112px] rounded-full bg-cyan-400/45 border-2 border-white/75 dark:border-cyan-300/60 shadow-[0_12px_30px_rgba(14,165,233,0.32)] backdrop-blur-xs flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-[-8deg] group-hover:scale-105">
                    <Image
                        src="/head-hand.png"
                        alt="Akshay profile"
                        width={86}
                        height={86}
                        className="w-[86px] h-[86px] object-contain drop-shadow-md transition-transform duration-300 ease-out group-hover:rotate-[8deg] group-hover:-translate-y-1"
                        priority
                    />
                </div>
            </div>
        </div>
    );
}
