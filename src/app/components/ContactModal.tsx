"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TOPICS = [
    { label: "Collaboration", starter: "Hey Akshay, I'd love to collaborate on " },
    { label: "Project Inquiry", starter: "Hi Akshay, I have a project idea around " },
    { label: "Freelance", starter: "Hello Akshay, I'm looking for help with " },
    { label: "Say Hi", starter: "Hey Akshay! Just wanted to say hi and " },
];

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
    const [isRendered, setIsRendered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const [selectedTopic, setSelectedTopic] = useState<string>("Collaboration");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    useEffect(() => {
        if (isOpen) {
            setIsRendered(true);
            const showTimer = setTimeout(() => setIsVisible(true), 10);
            document.body.style.overflow = "hidden";

            const handleKeyDown = (e: KeyboardEvent) => {
                if (e.key === "Escape") onClose();
            };
            window.addEventListener("keydown", handleKeyDown);

            return () => {
                clearTimeout(showTimer);
                window.removeEventListener("keydown", handleKeyDown);
            };
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => {
                setIsRendered(false);
                setSubmitStatus("idle");
                setSelectedTopic("Collaboration");
                setFormData({ name: "", email: "", message: "" });
            }, 300);
            document.body.style.overflow = "unset";
            return () => clearTimeout(timer);
        }
    }, [isOpen, onClose]);

    if (!isRendered) return null;

    const handleTopicSelect = (topic: (typeof TOPICS)[number]) => {
        setSelectedTopic(topic.label);
        setFormData((prev) => {
            const isStarterOrEmpty =
                !prev.message.trim() ||
                TOPICS.some((t) => prev.message === t.starter);
            return {
                ...prev,
                message: isStarterOrEmpty ? topic.starter : prev.message,
            };
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus("idle");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    message: `[${selectedTopic}] ${formData.message}`,
                }),
            });

            const data = await res.json();

            if (res.ok) {
                setSubmitStatus("success");
            } else {
                setSubmitStatus("error");
                setErrorMessage(data.error || "Failed to send message");
            }
        } catch {
            setSubmitStatus("error");
            setErrorMessage("Network error. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const modalContent = (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 pointer-events-auto h-[100dvh]">
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-black/45 dark:bg-black/65 backdrop-blur-md transition-opacity duration-300 ${
                    isVisible ? "opacity-100" : "opacity-0"
                }`}
                onClick={onClose}
            />

            {/* Modal Dialog */}
            <div
                className={`relative w-full max-w-xl max-h-[92vh] overflow-y-auto hide-scrollbar rounded-4xl border border-black/[0.08] dark:border-white/10 bg-gradient-to-br from-white via-[#fcfcfb] to-[#f4f3ef] dark:from-[#0d1117] dark:via-[#101622] dark:to-[#0d1117] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.2)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                }`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Ambient Corner Glows */}
                <div className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full bg-emerald-300/20 dark:bg-emerald-500/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 w-44 h-44 rounded-full bg-sky-300/20 dark:bg-sky-500/10 blur-3xl" />

                {/* Close Button */}
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 dark:bg-zinc-900/80 border border-black/[0.08] dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:scale-105 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-95 transition-all cursor-pointer"
                    aria-label="Close contact modal"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Header */}
                <div className="relative z-10 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-700/50">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Direct Inbox
                    </span>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-normal font-decorative tracking-[-0.02em] text-zinc-900 dark:text-white leading-tight">
                        Let&apos;s build something together
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                        Drop a quick note below and I&apos;ll get back to you shortly.
                    </p>
                </div>

                {submitStatus === "success" ? (
                    <div className="relative z-10 py-8 flex flex-col items-center justify-center text-center modal-content-enter">
                        <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/70 dark:border-emerald-700/50 rounded-full flex items-center justify-center mb-4 text-emerald-600 dark:text-emerald-400 shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h4 className="text-xl font-normal font-decorative text-zinc-900 dark:text-white">
                            Message Sent!
                        </h4>
                        <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                            Thank you for reaching out. I&apos;ll respond to your inbox soon.
                        </p>
                        <button
                            type="button"
                            onClick={onClose}
                            className="mt-6 px-6 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full text-sm font-semibold hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                        {/* Interactive Quick Topic Pills */}
                        <div className="space-y-1.5">
                            <span className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400 ml-0.5">
                                What&apos;s this about?
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {TOPICS.map((topic) => {
                                    const active = selectedTopic === topic.label;
                                    return (
                                        <button
                                            key={topic.label}
                                            type="button"
                                            onClick={() => handleTopicSelect(topic)}
                                            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer active:scale-95 ${
                                                active
                                                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs"
                                                    : "bg-white/80 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-300 border border-black/[0.07] dark:border-white/10 hover:border-zinc-300 dark:hover:border-zinc-600"
                                            }`}
                                        >
                                            {topic.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div className="space-y-1.5">
                                <label htmlFor="name" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-300 ml-0.5">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    className="w-full px-4 py-2.5 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-sm shadow-2xs"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="email" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-300 ml-0.5">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="w-full px-4 py-2.5 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-sm shadow-2xs"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between ml-0.5">
                                <label htmlFor="message" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-300">
                                    Your Message
                                </label>
                                <span className="text-[11px] text-zinc-400 tabular-nums">
                                    {formData.message.length}/500
                                </span>
                            </div>
                            <textarea
                                id="message"
                                name="message"
                                required
                                maxLength={500}
                                rows={4}
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell me about your idea, timeline, or just say hello..."
                                className="w-full px-4 py-3 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 rounded-2xl text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/35 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-sm resize-none shadow-2xs"
                            />
                        </div>

                        {submitStatus === "error" && (
                            <p className="text-red-500 text-xs ml-1 font-medium">{errorMessage}</p>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="group relative w-full mt-2 overflow-hidden rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold py-3.5 transition-all duration-300 hover:shadow-[0_12px_28px_rgba(16,185,129,0.22)] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {/* Shimmer Sweep */}
                            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 dark:via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                            <span className="relative z-10 flex items-center justify-center gap-2 text-sm tracking-wide">
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <span className="font-decorative font-normal text-base">Send Message</span>
                                        <svg
                                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={2.2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                        </svg>
                                    </>
                                )}
                            </span>
                        </button>
                    </form>
                )}
            </div>
        </div>
    );

    if (typeof document === "undefined") return null;
    return createPortal(modalContent, document.body);
}
