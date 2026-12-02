'use client';

import React, { useState } from 'react';
import { FiCheck, FiX, FiStar, FiGlobe, FiBriefcase } from 'react-icons/fi';

interface TestimonyFormProps {
  onSuccess?: () => void;
}

type FeedbackType = 'site' | 'work';

export default function TestimonyForm({ onSuccess }: TestimonyFormProps) {
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('site');
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    company: '',
    review: '',
    rating: 5,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    // Use existing Supabase schema fields without requiring any DB migration
    const payload =
      feedbackType === 'site'
        ? {
            ...formData,
            position: formData.position.trim() || 'Site Visitor',
            company: formData.company.trim() || 'Website Feedback',
          }
        : formData;

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', position: '', company: '', review: '', rating: 5 });
        setTimeout(() => setStatus('idle'), 5000);
        onSuccess?.();
      } else {
        throw new Error(result.error || 'Failed to submit review');
      }
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full p-6 bg-gradient-to-br from-white via-[#fcfcfb] to-[#f4f3ef] dark:from-[#0d1117] dark:via-[#101622] dark:to-[#0d1117] rounded-4xl border border-black/[0.06] dark:border-white/10 dark:ring-2 dark:ring-gray-700 shadow-[0_12px_36px_rgba(0,0,0,0.06)] overflow-hidden relative">
      <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-emerald-300/20 dark:bg-emerald-500/10 blur-2xl" />
      <div className="text-center mb-5">
        <h2 className="text-2xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white mb-1">
          Leave Feedback
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          Share thoughts on my website or working together.
        </p>
      </div>

      {status === 'success' ? (
        <div className="flex flex-col items-center justify-center py-8 text-center modal-content-enter">
          <div className="w-14 h-14 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mb-3 border border-emerald-500/20">
            <FiCheck size={28} />
          </div>
          <h3 className="text-lg font-normal font-decorative text-zinc-900 dark:text-white mb-1">
            Thank You!
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Submitted for review.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-5 px-5 py-2 text-xs font-semibold bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full hover:opacity-90 active:scale-95 transition-all cursor-pointer"
          >
            Submit another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Feedback Type Toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] border border-black/[0.04] dark:border-white/10">
            <button
              type="button"
              onClick={() => setFeedbackType('site')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                feedbackType === 'site'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <FiGlobe size={13} />
              Site Feedback
            </button>
            <button
              type="button"
              onClick={() => setFeedbackType('work')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                feedbackType === 'work'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <FiBriefcase size={13} />
              Work / Collab
            </button>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 ml-2 uppercase tracking-tight">
              Your Name *
            </label>
            <input
              required
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-2.5 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 transition-all text-sm"
            />
          </div>

          {feedbackType === 'work' ? (
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 ml-2 uppercase tracking-tight">
                  Position
                </label>
                <input
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="Engineer"
                  className="w-full px-4 py-2.5 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 transition-all text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 ml-2 uppercase tracking-tight">
                  Company
                </label>
                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company"
                  className="w-full px-4 py-2.5 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 transition-all text-sm"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 ml-2 uppercase tracking-tight">
                Role / Title (Optional)
              </label>
              <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                placeholder="Designer, Developer, Visitor..."
                className="w-full px-4 py-2.5 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 transition-all text-sm"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 ml-2 uppercase tracking-tight">
              Rating
            </label>
            <div className="flex items-center space-x-2 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl px-4 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                  className={`${
                    formData.rating >= star ? 'text-amber-400' : 'text-zinc-300 dark:text-zinc-700'
                  } transition-transform hover:scale-110 cursor-pointer`}
                >
                  <FiStar fill={formData.rating >= star ? 'currentColor' : 'none'} size={18} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 ml-2 uppercase tracking-tight">
              Feedback *
            </label>
            <textarea
              required
              name="review"
              value={formData.review}
              onChange={handleChange}
              rows={3}
              placeholder={
                feedbackType === 'site'
                  ? 'What do you think about the site, design, or projects?'
                  : 'Share your experience working together...'
              }
              className="w-full px-4 py-2.5 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 transition-all resize-none text-sm"
            />
          </div>

          {status === 'error' && (
            <div className="flex items-center space-x-2 text-red-500 text-[12px] bg-red-500/5 p-3 rounded-xl border border-red-500/10">
              <FiX className="shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative w-full py-3.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold rounded-2xl shadow-md hover:shadow-[0_10px_24px_rgba(16,185,129,0.2)] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden cursor-pointer"
          >
            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 dark:via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            {isSubmitting ? (
              <span className="relative z-10 flex items-center justify-center text-sm">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Submitting...
              </span>
            ) : (
              <span className="relative z-10 text-sm font-decorative font-normal">
                Send Feedback
              </span>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
