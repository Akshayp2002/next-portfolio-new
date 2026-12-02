'use client';

import React, { useEffect, useState } from 'react';
import TestimonyCard from './TestimonyCard';
import { Review } from '@/lib/supabase/reviews';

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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {reviews.map((review, index) => (
        <div
          key={review.id || index}
          className="h-full animate-in fade-in slide-in-from-bottom-2 duration-500"
          style={{ animationDelay: `${index * 80}ms` }}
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
  );
}
