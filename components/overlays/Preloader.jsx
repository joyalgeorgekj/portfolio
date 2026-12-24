"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { EASE_SWISS, SITE_META } from "@/data/portfolio";

const BOOT_STEPS = [
    { at: 0, label: "INITIALIZING ENVIRONMENT" },
    { at: 35, label: "LOADING MODULES" },
    { at: 72, label: "MOUNTING INTERFACE" },
    { at: 100, label: "READY" },
];

export default function Preloader({
    title = "PORTFOLIO",
    subtitle = "SOFTWARE DEVELOPER",
    onSplitStart,
    onComplete,
}) {
    const [progress, setProgress] = useState(0);
    const [isSplitting, setIsSplitting] = useState(false);

    useEffect(() => {
        document.body.style.overflow = "hidden";

        const duration = 900;
        const startTime = performance.now();
        let rafId;

        const tick = (now) => {
            const elapsed = now - startTime;
            const t = Math.min(elapsed / duration, 1);
            // Smooth cubic ease-out so it accelerates fast and settles crisply at 100
            const eased = 1 - Math.pow(1 - t, 3);
            setProgress(Math.round(eased * 100));

            if (t < 1) {
                rafId = requestAnimationFrame(tick);
            }
        };

        rafId = requestAnimationFrame(tick);

        const splitTimer = setTimeout(() => {
            setIsSplitting(true);
            onSplitStart?.();
            document.body.style.overflow = "";
        }, 1050);

        const doneTimer = setTimeout(() => {
            onComplete?.();
        }, 1900);

        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(splitTimer);
            clearTimeout(doneTimer);
            document.body.style.overflow = "";
        };
    }, [onSplitStart, onComplete]);

    const activeStep =
        [...BOOT_STEPS].reverse().find((step) => progress >= step.at)?.label ||
        BOOT_STEPS[0].label;

    const formattedProgress = String(progress).padStart(3, "0");

    const screenContent = (
        <div className="w-full h-full flex flex-col justify-between p-5 sm:p-8 md:p-12 select-none text-white">
            {/* Top Monospace System Header */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, ease: EASE_SWISS }}
                className="flex items-center justify-between pb-4 border-b border-white/15 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/55">
                <span>{SITE_META.brandShort}</span>
                <span>BUILD {SITE_META.year}</span>
            </motion.div>

            {/* Center Typographic Block + 1px Progress Hairline */}
            <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center">
                <div className="overflow-hidden">
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.55, ease: EASE_SWISS }}
                        className="font-bold uppercase tracking-[-0.04em] leading-none text-white"
                        style={{ fontSize: "clamp(2.25rem, 6.5vw, 5rem)" }}>
                        {title}
                    </motion.div>
                </div>

                <div className="overflow-hidden mt-3">
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{
                            duration: 0.55,
                            delay: 0.08,
                            ease: EASE_SWISS,
                        }}
                        className="font-mono text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-white/65 flex items-center justify-center gap-2">
                        <span>{subtitle}</span>
                        <motion.span
                            aria-hidden="true"
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{
                                duration: 0.7,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="inline-block w-1.5 h-3 bg-white/80"
                        />
                    </motion.div>
                </div>

                {/* 1px Swiss Progress Track */}
                <div className="w-full max-w-xs sm:max-w-sm mt-8">
                    <div className="w-full h-px bg-white/15 overflow-hidden">
                        <div
                            className="h-full bg-white"
                            style={{
                                width: `${progress}%`,
                                willChange: "width",
                            }}
                        />
                    </div>

                    <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                        <span>{activeStep}</span>
                        <span className="text-white tabular-nums">
                            {formattedProgress}%
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom Monospace Footer */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, ease: EASE_SWISS }}
                className="flex items-center justify-between pt-4 border-t border-white/15 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/45">
                <span>{SITE_META.location}</span>
                <span>SYS.OK</span>
            </motion.div>
        </div>
    );

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-50 flex pointer-events-none">
            {/* Left Curtain */}
            <motion.div
                initial={{ x: "0%" }}
                animate={{ x: isSplitting ? "-100%" : "0%" }}
                transition={{ duration: 0.85, ease: EASE_SWISS }}
                style={{ willChange: "transform" }}
                className="relative w-1/2 h-full bg-black overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-screen">
                    {screenContent}
                </div>
            </motion.div>

            {/* Right Curtain */}
            <motion.div
                initial={{ x: "0%" }}
                animate={{ x: isSplitting ? "100%" : "0%" }}
                transition={{ duration: 0.85, ease: EASE_SWISS }}
                style={{ willChange: "transform" }}
                className="relative w-1/2 h-full bg-black overflow-hidden">
                <div className="absolute inset-y-0 right-0 w-screen">
                    {screenContent}
                </div>
            </motion.div>
        </div>
    );
}