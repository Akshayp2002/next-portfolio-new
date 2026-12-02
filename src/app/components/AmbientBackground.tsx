export default function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Faint Architectural Dot Grid with Vignette */}
      <div className="absolute inset-0 bg-bento-dots" />

      {/* Slow-Drifting Soft Aurora Orbs */}
      <div className="animate-aurora-a absolute -top-28 -left-24 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full bg-sky-300/20 dark:bg-indigo-500/12 blur-3xl" />
      <div className="animate-aurora-b absolute top-[22%] -right-28 h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] rounded-full bg-emerald-300/20 dark:bg-emerald-500/10 blur-3xl" />
      <div className="animate-aurora-c absolute -bottom-28 left-[28%] h-[320px] w-[320px] sm:h-[460px] sm:w-[460px] rounded-full bg-amber-200/25 dark:bg-sky-500/10 blur-3xl" />
    </div>
  );
}

