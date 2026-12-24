"use client";

import { motion, AnimatePresence } from "framer-motion";
import CardShell from "@/components/layout/CardShell";
import { CAPABILITIES, EASE_SWISS } from "@/data/portfolio";

export default function WhatWeBuildCard({ activeStep = 0, onSelectStep }) {
    const activeItem = CAPABILITIES[activeStep] || CAPABILITIES[0];
    const total = CAPABILITIES.length;
    const isLastStep = activeStep === total - 1;

    return (
        <CardShell
            theme="offwhite"
            topLeft="WHAT WE BUILD"
            topRight={`${String(activeStep + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
            bottomLeft="BUILT FOR PRODUCTION"
            bottomRight={isLastStep ? "CONTACT BELOW ↓" : "SCROLL FOR NEXT ↓"}
            bottomBorder>
            <div className="max-w-5xl mx-auto w-full flex flex-col justify-center">
                {/* Desktop-only heading (mobile uses top bar to avoid double headings) */}
                <h2
                    className="hidden md:block font-bold uppercase tracking-[-0.04em] leading-[0.94] text-black mb-7"
                    style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)" }}>
                    WHAT WE BUILD
                </h2>

                {/* DESKTOP: 3x2 Interactive Swiss Grid synced with scroll */}
                <div className="hidden md:grid md:grid-cols-3 gap-px bg-black/15 border border-black/15">
                    {CAPABILITIES.map((item, idx) => {
                        const isActive = activeStep === idx;

                        return (
                            <button
                                key={item.title}
                                type="button"
                                onClick={() => onSelectStep?.(idx)}
                                className="group relative text-left bg-[#F5F5F3] p-6 lg:p-7 min-h-[185px] flex flex-col justify-between outline-none cursor-pointer overflow-hidden">
                                {isActive && (
                                    <motion.div
                                        layoutId="capability-active-bg"
                                        transition={{
                                            duration: 0.38,
                                            ease: EASE_SWISS,
                                        }}
                                        className="absolute inset-0 bg-black z-0"
                                    />
                                )}

                                <div className="relative z-10 flex items-center justify-between">
                                    <span
                                        className={`font-mono text-[11px] font-semibold tracking-[0.18em] transition-colors duration-300 ${
                                            isActive
                                                ? "text-white/60"
                                                : "text-black/45"
                                        }`}>
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                                            isActive
                                                ? "bg-white scale-100"
                                                : "bg-black/20 scale-75"
                                        }`}
                                    />
                                </div>

                                <div className="relative z-10 mt-5">
                                    <h3
                                        className={`text-sm lg:text-base font-bold uppercase tracking-[-0.01em] mb-2 transition-colors duration-300 ${
                                            isActive
                                                ? "text-white"
                                                : "text-black"
                                        }`}>
                                        {item.title}
                                    </h3>
                                    <p
                                        className={`text-xs lg:text-[13px] leading-relaxed transition-colors duration-300 ${
                                            isActive
                                                ? "text-white/80"
                                                : "text-black/65"
                                        }`}>
                                        {item.description}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* MOBILE: 6-Step Progress Bar + Single Reading Pane */}
                <div className="md:hidden flex flex-col">
                    <div
                        role="tablist"
                        aria-label="Capabilities"
                        className="grid grid-cols-6 gap-1.5 mb-8">
                        {CAPABILITIES.map((item, idx) => {
                            const isActive = activeStep === idx;
                            const isPast = idx < activeStep;

                            return (
                                <button
                                    key={item.title}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => onSelectStep?.(idx)}
                                    className="flex flex-col items-start gap-1.5 text-left py-1 outline-none">
                                    <span
                                        className={`w-full h-[2px] transition-colors duration-300 ${
                                            isActive
                                                ? "bg-black"
                                                : isPast
                                                  ? "bg-black/45"
                                                  : "bg-black/15"
                                        }`}
                                    />
                                    <span
                                        className={`font-mono text-[10px] font-semibold tracking-[0.12em] transition-colors duration-300 ${
                                            isActive
                                                ? "text-black"
                                                : "text-black/40"
                                        }`}>
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="min-h-[200px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeStep}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{
                                    duration: 0.25,
                                    ease: EASE_SWISS,
                                }}>
                                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-black/45 mb-2.5">
                                    CAPABILITY{" "}
                                    {String(activeStep + 1).padStart(2, "0")}
                                </div>

                                <h3
                                    className="font-bold uppercase tracking-[-0.035em] leading-[0.98] text-black mb-3.5"
                                    style={{
                                        fontSize: "clamp(1.65rem, 6vw, 2.25rem)",
                                    }}>
                                    {activeItem.title}
                                </h3>

                                <p className="text-sm sm:text-base leading-relaxed text-black/75">
                                    {activeItem.description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </CardShell>
    );
}