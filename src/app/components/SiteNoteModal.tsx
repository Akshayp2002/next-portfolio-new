"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { FiStar, FiX } from "react-icons/fi";

export interface SiteNoteData {
  name: string;
  position?: string;
  company?: string;
  review: string;
  rating: number;
  avatar?: string;
}

interface SiteNoteModalProps {
  note: SiteNoteData | null;
  onClose: () => void;
}

export default function SiteNoteModal({ note, onClose }: SiteNoteModalProps) {
  useEffect(() => {
    if (!note) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [note, onClose]);

  if (!note || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[1100] bg-black/50 backdrop-blur-sm p-4 flex items-center justify-center modal-backdrop-enter"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-4xl border border-black/[0.08] dark:border-white/10 bg-gradient-to-br from-white via-[#fcfcfb] to-[#f4f3ef] dark:from-[#0d1117] dark:via-[#101622] dark:to-[#0d1117] p-6 shadow-2xl modal-content-enter overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute -top-14 -right-14 w-36 h-36 rounded-full bg-sky-300/20 dark:bg-sky-500/10 blur-2xl" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close note"
          className="absolute top-4 right-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/80 dark:bg-zinc-900/80 border border-black/[0.08] dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <FiX className="h-4 w-4" />
        </button>

        <div className="relative z-10 flex items-center gap-3 pr-8">
          {note.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={note.avatar}
              alt={note.name}
              className="w-10 h-10 rounded-full object-cover shrink-0 border border-black/[0.06] dark:border-white/10"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(note.name)}&background=random`;
              }}
            />
          ) : null}
          <div className="min-w-0">
            <h3 className="text-base font-bold text-zinc-900 dark:text-white truncate">
              {note.name}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
              {note.position && note.position !== "Site Visitor"
                ? note.position
                : "Site Visitor"}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-3 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <FiStar
              key={star}
              size={14}
              className={
                star <= note.rating
                  ? "text-amber-400"
                  : "text-zinc-200 dark:text-zinc-800"
              }
              fill={star <= note.rating ? "currentColor" : "none"}
            />
          ))}
        </div>

        <p className="relative z-10 mt-4 text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed whitespace-pre-wrap max-h-[55vh] overflow-y-auto">
          &ldquo;{note.review}&rdquo;
        </p>
      </div>
    </div>,
    document.body
  );
}
