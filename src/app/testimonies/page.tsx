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
      <div className="max-w-[1200px] w-full px-4 space-y-6">
        {/* Compact Bento Header Banner */}
        <section className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-white via-[#fcfcfb] to-[#f4f3ef] dark:from-[#0d1117] dark:via-[#101622] dark:to-[#0d1117] border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky-200/30 dark:bg-indigo-500/10 blur-3xl" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-700/50">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Testimonies &bull; Feedback
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white">
              Kind words &amp; site feedback
            </h1>
            <p className="mt-1 max-w-xl text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Share thoughts about this website, our collaboration, or projects we built together.
            </p>
          </div>
        </section>

        {/* 2-Column Bento Split: Sticky Form Left + Separated Feed Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-6">
            <TestimonyForm />
          </div>

          <div className="lg:col-span-7">
            <TestimonyList />
          </div>
        </div>
      </div>
    </main>
  );
}
