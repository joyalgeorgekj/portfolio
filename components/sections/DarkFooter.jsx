"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_META, SOCIAL_LINKS } from "@/data/portfolio";
import SocialIcon from "@/components/ui/SocialIcons";

function Tooltip({ label }) {
    return (
        <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-white px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-black opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
            {label}
        </span>
    );
}

export default function DarkFooter({ footerRef }) {
    const [copied, setCopied] = useState(false);

    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ["start end", "end end"],
    });

    const xLineOne = useTransform(scrollYProgress, [0, 1], ["-10%", "0%"]);
    const xLineTwo = useTransform(scrollYProgress, [0, 1], ["10%", "0%"]);

    const handleCopyEmail = () => {
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(SITE_META.email).catch(() => {});
        } else {
            const textarea = document.createElement("textarea");
            textarea.value = SITE_META.email;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand("copy");
            } catch {}
            document.body.removeChild(textarea);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
    };

    const handleDownloadResume = () => {
        const blob = new Blob([buildResumeText()], {
            type: "text/plain;charset=utf-8",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Joyal_George_KJ_Resume.txt";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    const iconBtnClass =
        "group relative flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white/80 hover:border-white hover:bg-white hover:text-black transition-all duration-300 cursor-pointer";

    return (
        <footer
            id="contact"
            ref={footerRef}
            className="relative w-full min-h-[85vh] snap-start bg-black text-white flex flex-col justify-between overflow-hidden pt-20 sm:pt-28 pb-8 sm:pb-12">
            {/* Top Micro Label */}
            <div className="w-full px-5 sm:px-8 md:px-12 flex items-center justify-between text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                <span>DIRECT CONTACT</span>
                <span>{SITE_META.location}</span>
            </div>

            {/* Scroll-Linked Horizontal Opposing Display Lines */}
            <div className="w-full my-auto py-12 sm:py-16">
                <div className="border-t border-white/30 py-4 sm:py-6 overflow-hidden">
                    <motion.div
                        style={{ x: xLineOne, willChange: "transform" }}
                        className="text-center font-bold uppercase tracking-[-0.045em] leading-[0.9] text-white whitespace-nowrap">
                        <span
                            style={{ fontSize: "clamp(3rem, 11vw, 10.5rem)" }}>
                            WORK WITH US
                        </span>
                    </motion.div>
                </div>

                <div className="border-y border-white/30 py-4 sm:py-6 overflow-hidden">
                    <motion.div
                        style={{ x: xLineTwo, willChange: "transform" }}
                        className="text-center font-bold uppercase tracking-[-0.045em] leading-[0.9] text-white whitespace-nowrap">
                        <a
                            href={`mailto:${SITE_META.email}`}
                            className="hover:text-white/60 transition-colors duration-300 ease-[0.22,1,0.36,1]"
                            style={{ fontSize: "clamp(3rem, 11vw, 10.5rem)" }}>
                            GET IN TOUCH
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Icon Bar + Copyright */}
            <div className="w-full px-5 sm:px-8 md:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <nav
                    aria-label="Social Links and Direct Actions"
                    className="flex flex-wrap items-center gap-2.5">
                    {/* Social Icons from data/portfolio.js */}
                    {SOCIAL_LINKS.map((item) => {
                        const isExternal = item.href.startsWith("http");

                        return (
                            <motion.a
                                key={item.id}
                                href={item.href}
                                target={isExternal ? "_blank" : undefined}
                                rel={
                                    isExternal
                                        ? "noopener noreferrer"
                                        : undefined
                                }
                                aria-label={item.label}
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.94 }}
                                className={iconBtnClass}>
                                <Tooltip label={item.label} />
                                <SocialIcon id={item.id} label={item.label} />
                            </motion.a>
                        );
                    })}

                    {/* Hairline Divider */}
                    <span
                        aria-hidden="true"
                        className="mx-1.5 h-5 w-px bg-white/20"
                    />

                    {/* Copy Email Icon Button */}
                    <motion.button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={copied ? "Email Copied" : "Copy Email"}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        className={`${iconBtnClass} ${
                            copied ? "!border-white !bg-white !text-black" : ""
                        }`}>
                        <Tooltip label={copied ? "COPIED" : "COPY EMAIL"} />
                        {copied ? (
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true">
                                <path d="M20 6 9 17l-5-5" />
                            </svg>
                        ) : (
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true">
                                <rect
                                    width="14"
                                    height="14"
                                    x="8"
                                    y="8"
                                    rx="2"
                                    ry="2"
                                />
                                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                            </svg>
                        )}
                    </motion.button>

                    {/* Download Resume Icon Button */}
                    {/* Download Resume Icon Link */}
                    <motion.a
                        href={SITE_META.resume}
                        download="Joyal_George_KJ_Resume.pdf"
                        aria-label="Download Resume"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        className={iconBtnClass}>
                        <Tooltip label="RESUME" />
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" x2="12" y1="15" y2="3" />
                        </svg>
                    </motion.a>
                </nav>

                <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">
                    {SITE_META.fullName}, {SITE_META.year}
                </span>
            </div>
        </footer>
    );
}
