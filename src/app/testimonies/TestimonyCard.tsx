/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { FiStar } from 'react-icons/fi';

interface TestimonyCardProps {
  name: string;
  position?: string;
  company?: string;
  review: string;
  rating: number;
  avatar: string;
}

export default function TestimonyCard({
  name,
  position,
  company,
  review,
  rating,
  avatar,
}: TestimonyCardProps) {
  const isSiteFeedback =
    company === 'Website Feedback' || position === 'Site Visitor';
  const subtitle = [position, company].filter(Boolean).join(' • ');

  return (
    <article className="group relative h-full p-5 sm:p-6 bg-gradient-to-br from-white via-[#fcfcfb] to-[#f7f6f3] dark:from-[#0d1117] dark:via-[#101520] dark:to-[#0d1117] rounded-4xl border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Subtle hover corner glow */}
      <div className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-amber-200/25 dark:bg-indigo-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center space-x-3 min-w-0">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-black/[0.06] dark:border-white/10 shrink-0 bg-zinc-100 dark:bg-zinc-800">
            <img
              src={avatar}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
              }}
            />
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-zinc-900 dark:text-white text-sm leading-tight truncate">
              {name}
            </h4>
            {subtitle && (
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium truncate mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {isSiteFeedback && (
          <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/50">
            Site
          </span>
        )}
      </div>

      <div className="relative z-10 flex mb-3 space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FiStar
            key={star}
            size={13}
            className={
              star <= rating
                ? 'text-amber-400'
                : 'text-zinc-200 dark:text-zinc-800'
            }
            fill={star <= rating ? 'currentColor' : 'none'}
          />
        ))}
      </div>

      <p className="relative z-10 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed flex-grow">
        &ldquo;{review}&rdquo;
      </p>
    </article>
  );
}
