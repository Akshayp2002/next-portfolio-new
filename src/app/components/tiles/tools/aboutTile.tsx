import Image from "next/image";

export default function AboutTools() {
    return (
        <div className="group relative overflow-hidden flex flex-col justify-center h-full p-6 sm:px-10 lg:px-12 bg-gradient-to-br from-white via-[#fcfcfb] to-[#f4f3ef] dark:from-[#0d1117] dark:via-[#101622] dark:to-[#0d1117] rounded-4xl transition-all duration-300">
            {/* Subtle ambient corner glows */}
            <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-indigo-200/30 dark:bg-indigo-500/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-emerald-200/25 dark:bg-emerald-500/5 blur-2xl" />

            <div className="relative z-10 flex items-center gap-4 mb-3">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0">
                    <Image
                        src="/me-laptop.png"
                        alt="Akshay's Avatar Laptop"
                        width={80}
                        height={80}
                        priority
                        className="absolute inset-0 w-full h-full object-contain transition-all duration-500 opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-95 drop-shadow-sm"
                    />
                    <Image
                        src="/mecloud.png"
                        alt="Akshay's Avatar Cloud"
                        width={80}
                        height={80}
                        priority
                        className="absolute inset-0 w-full h-full object-contain transition-all duration-500 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-105 drop-shadow-sm"
                    />
                </div>

                <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-700/50">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                        Tools &amp; Stack
                    </span>
                    <h1 className="mt-1.5 text-lg sm:text-xl font-bold font-decorative tracking-tight text-zinc-900 dark:text-white leading-tight">
                        My daily toolkit.
                    </h1>
                </div>
            </div>

            <p className="relative z-10 text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed max-w-[520px]">
                I actively use a diverse set of modern frameworks, languages, and developer platforms in my daily work to build fast, reliable, and maintainable software.
            </p>
        </div>
    );
}
