'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useMemo, useState } from 'react';
import { FiStar } from 'react-icons/fi';
import TestimonyCard from './TestimonyCard';
import { Review } from '@/lib/supabase/reviews';

function isSiteFeedbackReview(review: Review): boolean {
  return (
    review.company === 'Website Feedback' ||
    review.position === 'Site Visitor'
  );
}

export default function TestimonyList() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/reviews');
        if (res.ok) {
          const data = await res.json();
          setReviews(data);
        }
      } catch (error: unknown) {
        console.error('Failed to fetch reviews:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const { workReviews, siteReviews } = useMemo(() => {
    const work: Review[] = [];
    const site: Review[] = [];
    for (const r of reviews) {
      if (isSiteFeedbackReview(r)) {
        site.push(r);
      } else {
        work.push(r);
      }
    }
    return { workReviews: work, siteReviews: site };
  }, [reviews]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-48 bg-white/80 dark:bg-zinc-900/70 rounded-4xl border border-black/5 dark:border-white/10"
          />
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12 bg-white/80 dark:bg-[#0d1117] rounded-4xl border border-black/5 dark:border-white/10">
        <p className="text-zinc-500 dark:text-zinc-400 text-xs font-bold uppercase tracking-widest">
          No testimonies yet
        </p>
        <p className="text-zinc-600 dark:text-zinc-300 text-sm mt-2">
          Be the first to leave one above!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* 1. Work & Collaboration Testimonies */}
      {workReviews.length > 0 && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2 pb-3 border-b border-black/[0.06] dark:border-white/10">
            <div className="space-y-0.5">
              <h2 className="text-xl sm:text-2xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white">
                Work &amp; Collaboration
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                Feedback from colleagues, teams, and clients.
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-300 border border-black/[0.06] dark:border-white/10">
              {workReviews.length} {workReviews.length === 1 ? 'Review' : 'Reviews'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {workReviews.map((review, index) => (
              <div
                key={review.id || index}
                className="h-full animate-in fade-in slide-in-from-bottom-2 duration-500"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <TestimonyCard
                  name={review.name}
                  position={review.position}
                  company={review.company}
                  review={review.review}
                  rating={review.rating}
                  avatar={review.avatar}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. Compact Site Visitor Feedback */}
      {siteReviews.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2 pb-2.5 border-b border-black/[0.06] dark:border-white/10">
            <div className="space-y-0.5">
              <h2 className="text-lg sm:text-xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white">
                Site Visitor Notes
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Quick impressions from visitors exploring the portfolio.
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/50">
              {siteReviews.length} {siteReviews.length === 1 ? 'Note' : 'Notes'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {siteReviews.map((item, index) => (
              <article
                key={item.id || index}
                className="p-3.5 rounded-3xl bg-white/85 dark:bg-[#0d1117]/90 border border-black/[0.05] dark:border-white/10 shadow-xs hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-7 h-7 rounded-full object-cover shrink-0 border border-black/[0.06] dark:border-white/10"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=random`;
                      }}
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                        {item.name}
                      </h4>
                      {item.position && item.position !== 'Site Visitor' && (
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                          {item.position}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FiStar
                        key={star}
                        size={10}
                        className={
                          star <= item.rating
                            ? 'text-amber-400'
                            : 'text-zinc-200 dark:text-zinc-800'
                        }
                        fill={star <= item.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-3">
                  &ldquo;{item.review}&rdquo;
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
