"use client";

import BlogCard from "@/components/blog/BlogCard";
import { BlogPost } from "@/lib/contentful/blogs";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export default function BlogGrid({ items }: { items: BlogPost[] }) {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (selectedBlog) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedBlog]);

  if (items.length === 0) {
    return (
      <div className="rounded-4xl bg-white/80 dark:bg-[#0d1117] border border-black/5 dark:border-white/10 p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
        No blog posts found. Check your Contentful env values and content type.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {items.map((blog) => (
          <BlogCard key={blog.id} blog={blog} onOpenDetails={setSelectedBlog} />
        ))}
      </div>

      {selectedBlog
        ? createPortal(
            <div
              className="fixed inset-0 z-[1100] bg-black/50 backdrop-blur-sm p-4 flex items-center justify-center modal-backdrop-enter"
              onClick={() => setSelectedBlog(null)}
            >
              <div
                className="w-full max-w-4xl max-h-[88vh] overflow-y-auto hide-scrollbar rounded-4xl bg-white dark:bg-[#0d1117] border border-black/5 dark:border-white/10 dark:ring-2 dark:ring-gray-700 shadow-2xl modal-content-enter"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="relative h-56 sm:h-80 overflow-hidden bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900 rounded-t-4xl">
                  {selectedBlog.posterUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={selectedBlog.posterUrl}
                      alt={selectedBlog.headding || "Blog cover"}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setSelectedBlog(null)}
                    className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors backdrop-blur-xs cursor-pointer"
                    aria-label="Close blog details"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="p-5 sm:p-7">
                  <h3 className="text-xl sm:text-2xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white">
                    {selectedBlog.headding || "Untitled"}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {formatDate(selectedBlog.createdAt)}
                  </p>

                  <div className="mt-5">
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">My Notes</h4>
                    <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed whitespace-pre-wrap">
                      {selectedBlog.description?.trim() || selectedBlog.quickLook?.trim() || "No detailed description available."}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {selectedBlog.tags.map((tag, index) => (
                        <span
                          key={`${tag.name || "tag"}-${index}`}
                          style={{ backgroundColor: tag.color || "#4B5563" }}
                          className="text-white text-xs font-medium px-2.5 py-1 rounded-full"
                        >
                          #{tag.name || "tag"}
                        </span>
                      ))}
                    </div>

                    {selectedBlog.link ? (
                      <a
                        href={`${selectedBlog.link}?ref=devakshay.vercel.app`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 hover:opacity-90 transition-opacity"
                      >
                        Read full post
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                        </svg>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
