import Link from "next/link";
import { BlogPost } from "@/lib/contentful/blogs";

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

type BlogCardProps = {
  blog: BlogPost;
  onOpenDetails: (blog: BlogPost) => void;
};

export default function BlogCard({ blog, onOpenDetails }: BlogCardProps) {
  const date = formatDate(blog.createdAt);

  return (
    <article
      className="group relative cursor-pointer bg-gradient-to-br from-white via-[#fcfcfb] to-[#f8f7f4] dark:from-[#0d1117] dark:via-[#101520] dark:to-[#0d1117] border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 rounded-4xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
      onClick={() => onOpenDetails(blog)}
    >
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 shrink-0">
        {blog.posterUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105"
            src={blog.posterUrl}
            alt={blog.headding || "Blog cover"}
            loading="lazy"
          />
        ) : null}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="space-y-2 flex-1">
          <h3 className="text-lg font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white line-clamp-2 leading-snug">
            {blog.headding || "Untitled"}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            {blog.quickLook || ""}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {blog.tags.slice(0, 3).map((tag, index) => (
              <span
                key={`${tag.name || "tag"}-${index}`}
                style={{ backgroundColor: tag.color || "#4B5563" }}
                className="text-white text-[10px] font-semibold px-2 py-0.5 rounded-full opacity-90"
              >
                {tag.name || "tag"}
              </span>
            ))}
            {blog.tags.length > 3 ? (
              <span className="text-zinc-500 dark:text-zinc-400 text-[10px] px-1.5 py-0.5 font-medium">
                +{blog.tags.length - 3}
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3.5 border-t border-black/[0.05] dark:border-white/[0.06] mt-4 shrink-0">
          <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-400">{date}</span>
          {blog.link ? (
            <Link
              href={`${blog.link}?ref=devakshay.vercel.app`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read ${blog.headding || "article"}`}
              onClick={(event) => event.stopPropagation()}
              className="group/btn"
            >
              <div className="bg-white dark:bg-[#0d1117] text-[#0d1117] dark:text-white w-10 h-10 rounded-full flex justify-start items-center ring-2 ring-gray-200 dark:ring-gray-700 hover:ring-4 hover:ring-gray-300 dark:hover:ring-gray-500 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden hover:w-[104px] shadow-[0_6px_14px_rgba(0,0,0,0.08)]">
                <div className="min-w-[40px] h-full flex justify-center items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18.256 18.256" fill="none">
                    <g transform="translate(5.363 5.325)">
                      <path d="M14.581,7.05,7.05,14.581" transform="translate(-7.05 -7.012)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      <path d="M10,7l5.287.037.038,5.287" transform="translate(-7.756 -7)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </g>
                  </svg>
                </div>
                <span className="text-[13px] whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/btn:opacity-100 delay-75 pr-4 font-decorative">
                  Read
                </span>
              </div>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
