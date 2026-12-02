import React from 'react';
import TestimonyForm from './TestimonyForm';
import TestimonyList from './TestimonyList';

export const metadata = {
  title: 'Testimonies | Akshay',
  description: 'Share your experience working with me or leave feedback on the site.',
};

export default function TestimoniesPage() {
  return (
    <main className="min-h-screen py-5 flex justify-center">
      <div className="max-w-[1200px] w-full px-4">
        {/* Top Header */}
        <div className="text-center mb-6 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/80 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10 backdrop-blur-md shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Testimonies &bull; Feedback
          </span>
          <h1 className="text-2xl sm:text-3xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white">
            Kind words &amp; site feedback
          </h1>
          <p className="max-w-md mx-auto text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
            Share thoughts about this website, our collaboration, or projects we built together.
          </p>
        </div>

        {/* The Form Section */}
        <div className="mb-10 md:mb-12">
          <TestimonyForm />
        </div>

        {/* Separated Work Testimonies & Compact Site Visitor Feedback */}
        <TestimonyList />
      </div>
    </main>
  );
}
