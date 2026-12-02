"use client";

import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiX,
  FiCode,
  FiStar,
} from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa6";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import styled, { keyframes } from "styled-components";
import { careersData, type CareerEntry, type CareerProject } from "@/components/tiles/about/careers";
import SiteNoteModal, { type SiteNoteData } from "@/components/SiteNoteModal";

const spinGlow = keyframes`
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
`;

const GlowContainer = styled.div`
  position: relative;
  padding: 1.5px;
  background: transparent;
  overflow: hidden;
  border-radius: 1.5rem;
  height: 100%;
  display: flex;
`;

const GlowBorder = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 300%;
  height: 300%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    transparent 110deg,
    rgba(56, 189, 248, 0.45) 155deg,
    rgba(16, 185, 129, 0.45) 185deg,
    transparent 230deg,
    transparent 360deg
  );
  animation: ${spinGlow} 6s linear infinite;
  z-index: 0;
  filter: blur(6px);
  opacity: 0.45;
  transition: opacity 0.3s ease;
`;

type TestimonialItem = {
  id: number;
  quote: string;
  name: string;
  position: string;
  company: string;
  rating: number;
};

const skills = ["Software Developer", "Open Source", "Product Engineering", "UI Craft"];

const education = [
  {
    degree: "BCA",
    institute: "Manipal University Jaipur",
    period: "2024 - Present",
  },
  {
    degree: "Computer Engineering & IT Infrastructure",
    institute: "NTTF Bangalore",
    period: "2019 - 2022",
  },
  {
    degree: "Plus Two Computer Science",
    institute: "GVHSS Sivapuram",
    period: "2017 - 2019",
  },
  {
    degree: "SSLC",
    institute: "GHSS Balussery",
    period: "2016 - 2017",
  },
];

function Pill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/85 px-3 py-1 text-xs font-semibold text-zinc-700 shadow-2xs dark:border-white/10 dark:bg-zinc-900/85 dark:text-zinc-200">
      <FiCode className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
      {label}
    </span>
  );
}

function SectionCard({
  title,
  badge,
  children,
}: {
  title: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-4xl bg-gradient-to-br from-white via-[#fcfcfb] to-[#f6f5f2] dark:from-[#0d1117] dark:via-[#101520] dark:to-[#0d1117] border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 pb-4">
        <h2 className="text-lg font-bold font-decorative tracking-tight text-zinc-900 dark:text-white sm:text-xl md:text-2xl">
          {title}
        </h2>
        {badge && (
          <span className="rounded-full border border-black/[0.06] bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-600 dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-300">
            {badge}
          </span>
        )}
      </div>
      <div>{children}</div>
    </section>
  );
}
function ModalPortal({ children }: { children: React.ReactNode }) {
  if (typeof document === "undefined") return null;

  return createPortal(children, document.body);
}

function TestimonialSkeleton() {
  return (
    <div className="h-full animate-pulse rounded-3xl border border-gray-200/80 bg-[#f8fafc] p-4 dark:border-gray-700 dark:bg-[#111821] sm:p-5 flex flex-col">
      <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-3 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-3 w-4/6 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
      <div className="mt-auto pt-6">
        <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="mt-2 h-3 w-32 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  );
}

const EMPTY_TESTIMONIALS: TestimonialItem[] = [];

export default function AboutContent({ testimonials: initialTestimonials = EMPTY_TESTIMONIALS }: { testimonials?: TestimonialItem[] }) {
  const [isTimelineOpen, setIsTimelineOpen] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState<CareerEntry | null>(null);
  const [projectCarousel, setProjectCarousel] = useState<{
    projects: CareerProject[];
    index: number;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(initialTestimonials);
  const [loading, setLoading] = useState(initialTestimonials.length === 0);
  const [selectedSiteNote, setSelectedSiteNote] = useState<SiteNoteData | null>(null);

  const previewExperience = useMemo(() => careersData.slice(0, 2), []);
  const previewEducation = useMemo(() => education.slice(0, 2), []);

  const { workTestimonials, siteTestimonials } = useMemo(() => {
    const work: TestimonialItem[] = [];
    const site: TestimonialItem[] = [];
    for (const item of testimonials) {
      if (item.company === "Website Feedback" || item.position === "Site Visitor") {
        site.push(item);
      } else {
        work.push(item);
      }
    }
    return { workTestimonials: work, siteTestimonials: site };
  }, [testimonials]);

  useEffect(() => {
    if (initialTestimonials.length === 0) {
      const fetchTestimonials = async () => {
        try {
          const response = await fetch('/api/reviews');
          const data = (await response.json()) as Array<{
            id: number;
            review?: string;
            quote?: string;
            name: string;
            position: string;
            company: string;
            rating?: number;
          }>;
          const formattedData = data.map((item) => ({
            id: item.id,
            quote: item.review || item.quote || "",
            name: item.name,
            position: item.position,
            company: item.company,
            rating: item.rating ?? 5,
          }));
          setTestimonials(formattedData);
        } catch (error) {
          console.error("Failed to fetch testimonials:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchTestimonials();
    } else {
      setTestimonials(initialTestimonials);
      setLoading(false);
    }
  }, [initialTestimonials]);
  useEffect(() => {
    const isAnyModalOpen = Boolean(selectedCareer || projectCarousel || isTimelineOpen);
    const previousOverflow = document.body.style.overflow;

    if (isAnyModalOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedCareer, projectCarousel, isTimelineOpen]);

  return (
    <main className="min-h-screen py-5 flex justify-center">
      <div className="max-w-[1200px] w-full px-4">
        <div className="grid grid-cols-1 gap-5">
          <section className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-white via-[#fcfcfb] to-[#f4f3ef] dark:from-[#0d1117] dark:via-[#101622] dark:to-[#0d1117] border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-4 sm:p-5 lg:p-6">
            <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-sky-200/35 dark:bg-sky-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-amber-200/25 dark:bg-amber-500/5 blur-3xl" />

            <div className="relative z-10 flex flex-col justify-center">
              <div className="flex items-center gap-3.5 sm:gap-4 mb-2.5">
                <div className="relative shrink-0 w-fit">
                  <Image
                    src="/mepopper.png"
                    alt="Akshay profile"
                    width={64}
                    height={64}
                    priority
                    className="w-14 sm:w-16 h-auto object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)]"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-700/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    About Me
                  </span>
                  <h1 className="mt-1 text-base sm:text-lg font-bold font-decorative tracking-tight text-zinc-900 dark:text-white leading-tight">
                    Building products that feel effortless.
                  </h1>
                </div>
              </div>

              <p className="text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed max-w-[880px]">
                I&apos;m a Software Developer from Kerala who loves turning complex ideas into fast, intuitive digital products and open-source tools. From architecting reliable backend systems to sweating the smallest UI details, I&apos;m driven by curiosity and building software people genuinely enjoy using.
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Pill key={skill} label={skill} />
                ))}
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionCard title="Experience" badge="Career">
                <div className="space-y-3.5">
                  {previewExperience.map((item) => (
                    <GlowContainer key={`${item.role}-${item.company}`}>
                      <GlowBorder />
                      <article
                        className="relative z-10 h-full w-full rounded-[calc(1.5rem-1.5px)] border border-gray-200 bg-white p-3.5 dark:border-gray-700 dark:bg-[#111821] cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-gray-200 dark:hover:ring-gray-600 sm:p-4 overflow-hidden"
                        onClick={() => setSelectedCareer(item)}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0">
                            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-gray-50 dark:border-gray-600 dark:bg-[#0d1117]">
                              <Image
                                src={item.logo}
                                alt={`${item.company} logo`}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">{item.role}</h3>
                              <p className="mt-1 text-xs font-medium text-sky-700 dark:text-sky-300 truncate sm:text-sm">{item.company}</p>
                            </div>
                          </div>
                          <span className={`inline-flex shrink-0 whitespace-nowrap items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-semibold text-gray-600 dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-200 ${item.current ? "ring-1 ring-green-500 text-green-500" : ""}`}>
                            {item.badge}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-3">
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 sm:text-xs">{item.period}</p>
                          <p className="text-[11px] font-semibold text-gray-600 dark:text-gray-300 text-right sm:text-xs">View details</p>
                        </div>
                      </article>
                    </GlowContainer>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("experience");
                      setIsTimelineOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-200 dark:hover:bg-[#151f2b]"
                  >
                    See all experience
                    <FiArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </SectionCard>
            </div>

            <div className="lg:col-span-5">
              <SectionCard title="Education" badge="Studies">
                <div className="space-y-3.5">
                  {previewEducation.map((item) => (
                    <GlowContainer key={`${item.degree}-${item.institute}`}>
                      < GlowBorder />
                      <article
                        className="relative z-10 w-full rounded-[calc(1.5rem-1.5px)] border border-gray-200 bg-white p-3.5 dark:border-gray-700 dark:bg-[#111821] sm:p-4 overflow-hidden"
                      >
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">{item.degree}</h3>
                        <p className="mt-1 text-xs font-medium text-sky-700 dark:text-sky-300 sm:text-sm">{item.institute}</p>
                        <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 sm:text-xs">{item.period}</p>
                      </article>
                    </GlowContainer>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("education");
                      setIsTimelineOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-200 dark:hover:bg-[#151f2b]"
                  >
                    See all studies
                    <FiArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </SectionCard>
            </div>
          </div>

          <SectionCard title="Testimonials">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs leading-6 text-gray-600 dark:text-gray-300 sm:text-sm sm:leading-7">
                A few kind words from people I have worked with.
              </p>
              <Link
                href="/testimonies"
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-2xs transition-all hover:scale-[1.03] hover:border-emerald-300 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-emerald-500/40"
              >
                Give Feedback
                <FiArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                <TestimonialSkeleton />
                <TestimonialSkeleton />
                <TestimonialSkeleton />
              </div>
            ) : testimonials.length > 0 ? (
              <div className="space-y-6">
                {workTestimonials.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {workTestimonials.map((item) => (
                      <article
                        key={item.id}
                        className="group relative h-full rounded-3xl border border-black/[0.06] bg-white/90 p-5 dark:border-white/10 dark:bg-[#111821] shadow-2xs hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-[#0d1117] dark:text-zinc-300">
                            <FaQuoteLeft className="h-3.5 w-3.5" />
                          </div>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/40">
                            <FiStar className="h-3 w-3" fill="currentColor" />
                            {item.rating ?? 5}
                          </span>
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-sm">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                        <div className="mt-auto pt-4">
                          <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-white">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                            {item.position} {item.company ? `• ${item.company}` : ""}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {siteTestimonials.length > 0 && (
                  <div className="space-y-3 pt-2 border-t border-black/[0.06] dark:border-white/10">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-normal font-decorative text-zinc-900 dark:text-white">
                        Site Visitor Notes
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/50">
                        {siteTestimonials.length} {siteTestimonials.length === 1 ? "Note" : "Notes"}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {siteTestimonials.map((item) => (
                        <article
                          key={item.id}
                          role="button"
                          tabIndex={0}
                          onClick={() =>
                            setSelectedSiteNote({
                              name: item.name,
                              position: item.position,
                              company: item.company,
                              review: item.quote,
                              rating: item.rating ?? 5,
                            })
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedSiteNote({
                                name: item.name,
                                position: item.position,
                                company: item.company,
                                review: item.quote,
                                rating: item.rating ?? 5,
                              });
                            }
                          }}
                          className="p-3.5 rounded-3xl bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200/50 dark:border-sky-800/40 shadow-2xs hover:-translate-y-0.5 hover:border-sky-300 dark:hover:border-sky-600/60 transition-all duration-200 flex flex-col justify-between gap-2 cursor-pointer text-left"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                              {item.name}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 dark:bg-zinc-900/90 text-amber-600 dark:text-amber-400 border border-black/[0.05] dark:border-white/10 shrink-0">
                              <FiStar className="h-2.5 w-2.5" fill="currentColor" />
                              {item.rating ?? 5}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-3">
                            &ldquo;{item.quote}&rdquo;
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-10 text-zinc-500 dark:text-zinc-400">
                No testimonials yet.
              </div>
            )}
          </SectionCard>
        </div>
      </div>

      {selectedCareer && (
        <ModalPortal>
          <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm modal-backdrop-enter">
          <div className="w-full max-w-4xl rounded-4xl border border-gray-200 bg-[#f8fafc] shadow-2xl dark:border-gray-700 dark:bg-[#0d1117] modal-content-enter">
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4 dark:border-gray-700 sm:px-5 md:px-6">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-gray-300 bg-white dark:border-gray-600 dark:bg-[#111821]">
                  <Image
                    src={selectedCareer.logo}
                    alt={`${selectedCareer.company} logo`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold text-gray-900 dark:text-white sm:text-xl">{selectedCareer.company}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300 sm:text-sm">{selectedCareer.role} • {selectedCareer.period}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCareer(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-[#151f2b]"
                aria-label="Close career details"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[78vh] space-y-4 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5 md:px-6">
              <section className="rounded-3xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-[#111821]">
                <h4 className="text-base font-bold tracking-wide text-gray-800 dark:text-gray-100 sm:text-lg">Overview</h4>
                <p className="mt-2 text-xs leading-6 text-gray-700 dark:text-gray-200 sm:text-sm sm:leading-7">{selectedCareer.overview}</p>
              </section>

              <section className="rounded-3xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-[#111821]">
                <h4 className="text-base font-bold tracking-wide text-gray-800 dark:text-gray-100 sm:text-lg">My Role</h4>
                <p className="mt-2 text-xs leading-6 text-gray-700 dark:text-gray-200 sm:text-sm sm:leading-7">{selectedCareer.myRole}</p>
              </section>

              <section className="rounded-3xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-[#111821]">
                <h4 className="text-base font-bold tracking-wide text-gray-800 dark:text-gray-100 sm:text-lg">Projects</h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {selectedCareer.projects.map((project, index) => (
                    <article
                      key={project.name}
                      className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-600 dark:bg-[#0d1117] cursor-pointer"
                      onClick={() =>
                        setProjectCarousel({
                          projects: selectedCareer.projects,
                          index,
                        })
                      }
                    >
                      <div className="relative h-28 w-full">
                        <Image
                          src={project.image}
                          alt={project.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 p-3">
                        <p className="text-xs font-semibold text-gray-700 dark:text-gray-200">{project.name}</p>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(event) => event.stopPropagation()}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-600 dark:border-gray-600 dark:bg-[#111821] dark:text-gray-200"
                          >
                            <FiExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="h-[220px] rounded-3xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-[#111821]">
                <h4 className="text-base font-bold tracking-wide text-gray-800 dark:text-gray-100 sm:text-lg">Skills Acquired</h4>
                <div className="mt-3 grid max-h-[155px] grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
                  {selectedCareer.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex h-11 w-full items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-2.5 py-2 dark:border-gray-600 dark:bg-[#0d1117]"
                      title={skill.name}
                    >
                      <Image
                        src={skill.icon}
                        alt={skill.name}
                        width={22}
                        height={22}
                        className="object-contain"
                      />
                      <span className="text-[11px] font-medium text-gray-700 dark:text-gray-200 sm:text-xs">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
          </div>
        </ModalPortal>
      )}

      {projectCarousel && (
        <ModalPortal>
          <div className="fixed inset-0 z-[1020] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm modal-backdrop-enter">
          <div className="w-full max-w-5xl rounded-3xl border border-gray-300 bg-white p-3 dark:border-gray-600 dark:bg-[#0d1117] modal-content-enter">
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">
                  {projectCarousel.projects[projectCarousel.index]?.name}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {projectCarousel.index + 1} / {projectCarousel.projects.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProjectCarousel(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-[#151f2b]"
                aria-label="Close project preview"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-[#f8fafc] dark:border-gray-700 dark:bg-[#111821]">
              <div className="relative h-[48vh] w-full sm:h-[56vh]">
                <Image
                  src={projectCarousel.projects[projectCarousel.index]?.image}
                  alt={projectCarousel.projects[projectCarousel.index]?.name}
                  fill
                  className="object-contain"
                />
              </div>

              {projectCarousel.projects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setProjectCarousel((prev) => {
                        if (!prev) return prev;
                        const nextIndex =
                          prev.index === 0 ? prev.projects.length - 1 : prev.index - 1;
                        return { ...prev, index: nextIndex };
                      })
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white/90 text-gray-700 hover:bg-white dark:border-gray-600 dark:bg-[#0d1117]/90 dark:text-gray-200"
                    aria-label="Previous project"
                  >
                    <FiChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setProjectCarousel((prev) => {
                        if (!prev) return prev;
                        const nextIndex =
                          prev.index === prev.projects.length - 1 ? 0 : prev.index + 1;
                        return { ...prev, index: nextIndex };
                      })
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white/90 text-gray-700 hover:bg-white dark:border-gray-600 dark:bg-[#0d1117]/90 dark:text-gray-200"
                    aria-label="Next project"
                  >
                    <FiChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
          </div>
        </ModalPortal>
      )}

      {isTimelineOpen && (
        <ModalPortal>
          <div className="fixed inset-0 z-[1010] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm modal-backdrop-enter">
          <div className="w-full max-w-3xl rounded-4xl border border-gray-200 bg-white p-4 shadow-2xl dark:border-gray-700 dark:bg-[#0d1117] modal-content-enter sm:p-5 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">Career & Studies Timeline</h3>
              <button
                type="button"
                onClick={() => setIsTimelineOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-[#151f2b]"
                aria-label="Close timeline"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("experience")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  activeTab === "experience"
                    ? "bg-gray-900 text-white dark:bg-white dark:text-[#0d1117]"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-200 dark:hover:bg-[#151f2b]"
                }`}
              >
                Experience
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("education")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  activeTab === "education"
                    ? "bg-gray-900 text-white dark:bg-white dark:text-[#0d1117]"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-200 dark:hover:bg-[#151f2b]"
                }`}
              >
                Education
              </button>
            </div>

            <div className="mt-5 max-h-[60vh] space-y-3 overflow-y-auto pr-1">
              {activeTab === "experience"
                ? careersData.map((item) => (
                    <GlowContainer key={item.id}>
                      <GlowBorder />
                      <article
                        className="relative z-10 w-full h-full rounded-[calc(1.5rem-1.5px)] border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-[#111821] cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-gray-200 dark:hover:ring-gray-600 overflow-hidden"
                        onClick={() => {
                          setSelectedCareer(item);
                          setIsTimelineOpen(false);
                        }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0">
                            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-gray-50 dark:border-gray-600 dark:bg-[#0d1117]">
                              <Image
                                src={item.logo}
                                alt={`${item.company} logo`}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-base font-semibold text-gray-900 dark:text-white">{item.role}</h4>
                              <p className="mt-1 text-sm font-medium text-sky-700 dark:text-sky-300 truncate">{item.company}</p>
                            </div>
                          </div>
                          <span className={`inline-flex shrink-0 whitespace-nowrap items-center rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-semibold text-gray-600 dark:border-gray-600 dark:bg-[#0d1117] dark:text-gray-200 ${item.current ? "ring-1 ring-green-500 text-green-500" : ""}`}>
                            {item.badge}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-3">
                          <p className="text-xs text-gray-500 dark:text-gray-400">{item.period}</p>
                          <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 text-right">View details</p>
                        </div>
                      </article>
                    </GlowContainer>
                  ))
                : education.map((item) => (
                    <GlowContainer key={`${item.degree}-${item.institute}`}>
                      <GlowBorder />
                      <article
                        className="relative z-10 w-full rounded-[calc(1.5rem-1.5px)] border border-gray-200/80 bg-gray-50/70 p-4 dark:border-gray-700 dark:bg-[#111821] overflow-hidden"
                      >
                        <h4 className="text-base font-semibold text-gray-900 dark:text-white">{item.degree}</h4>
                        <p className="mt-1 text-sm font-medium text-sky-700 dark:text-sky-300">{item.institute}</p>
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{item.period}</p>
                      </article>
                    </GlowContainer>
                  ))}
            </div>
          </div>
          </div>
        </ModalPortal>
      )}
      <SiteNoteModal note={selectedSiteNote} onClose={() => setSelectedSiteNote(null)} />
    </main>
  );
}