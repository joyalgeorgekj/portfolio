"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_META, buildResumeText } from "@/data/portfolio";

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

    return (
        <footer
            ref={footerRef}
            id="contact"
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

            {/* Bottom Left Action Links */}
            <div className="w-full px-5 sm:px-8 md:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <nav
                    aria-label="Contact and Footer Actions"
                    className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/80">
                    {/* Copy Email Link */}
                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="group relative py-1 hover:text-white transition-colors duration-300">
                        <span className="relative z-10">
                            {copied ? "EMAIL COPIED" : "COPY EMAIL"}
                        </span>
                        <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-white transition-all duration-300 ease-[0.22,1,0.36,1] group-hover:w-full" />
                    </button>

                    {/* GitHub Link */}
                    <a
                        href={SITE_META.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative py-1 hover:text-white transition-colors duration-300">
                        <span className="relative z-10">GITHUB</span>
                        <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-white transition-all duration-300 ease-[0.22,1,0.36,1] group-hover:w-full" />
                    </a>

                    {/* Download Resume Link */}
                    <button
                        type="button"
                        onClick={handleDownloadResume}
                        className="group relative py-1 hover:text-white transition-colors duration-300">
                        <span className="relative z-10">DOWNLOAD RESUME</span>
                        <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-white transition-all duration-300 ease-[0.22,1,0.36,1] group-hover:w-full" />
                    </button>
                </nav>

                <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">
                    {SITE_META.fullName}, {SITE_META.year}
                </span>
            </div>
        </footer>
    );
}