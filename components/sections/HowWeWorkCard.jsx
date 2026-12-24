"use client";

import { motion, AnimatePresence } from "framer-motion";
import CardShell from "@/components/layout/CardShell";
import { APPROACH_STEPS, EASE_SWISS } from "@/data/portfolio";

export default function HowWeWorkCard({ activeStep = 0, onSelectStep }) {
    const activeData = APPROACH_STEPS[activeStep] || APPROACH_STEPS[0];
    const total = APPROACH_STEPS.length;
    const isLastStep = activeStep === total - 1;

    return (
        <CardShell
            theme="white"
            topLeft="HOW WE WORK"
            topRight={`${String(activeStep + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
            bottomLeft="STEWARDSHIP FIRST"
            bottomRight={isLastStep ? "NEXT SECTION ↓" : "SCROLL FOR NEXT PHASE ↓"}
            bottomBorder>
            <div className="max-w-5xl mx-auto w-full flex flex-col justify-center">
                {/* Desktop-only section heading (mobile uses top bar to avoid double headings) */}
                <h2
                    className="hidden md:block font-bold uppercase tracking-[-0.04em] leading-[0.94] text-black mb-8"
                    style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)" }}>
                    HOW WE WORK
                </h2>

                {/* Mobile 4-Step Progress Bar & Tappable Tabs */}
                <div
                    role="tablist"
                    aria-label="Work Process Phases"
                    className="grid grid-cols-4 gap-2 mb-6 md:hidden">
                    {APPROACH_STEPS.map((step, idx) => {
                        const isActive = activeStep === idx;
                        const isPast = idx < activeStep;

                        return (
                            <button
                                key={step.title}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => onSelectStep?.(idx)}
                                className="flex flex-col items-start gap-1.5 text-left py-1">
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
                                    className={`font-mono text-[10px] font-semibold tracking-[0.16em] transition-colors duration-300 ${
                                        isActive ? "text-black" : "text-black/40"
                                    }`}>
                                    {String(idx + 1).padStart(2, "0")}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Main Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 md:border-t md:border-black/15">
                    {/* Desktop Left Column: Step List synced with scroll */}
                    <div
                        role="tablist"
                        aria-label="Work Process Phases"
                        className="hidden md:flex md:col-span-5 flex-col divide-y divide-black/15 md:border-r md:border-black/15">
                        {APPROACH_STEPS.map((step, idx) => {
                            const isActive = activeStep === idx;
                            return (
                                <button
                                    key={step.title}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => onSelectStep?.(idx)}
                                    className={`group relative flex items-center justify-between text-left py-5 pr-6 pl-4 outline-none cursor-pointer transition-colors duration-300 ${
                                        isActive
                                            ? "bg-black/[0.03] text-black"
                                            : "text-black/40 hover:text-black/75"
                                    }`}>
                                    {isActive && (
                                        <motion.span
                                            layoutId="approach-active-bar"
                                            transition={{
                                                duration: 0.35,
                                                ease: EASE_SWISS,
                                            }}
                                            className="absolute inset-y-0 left-0 w-[2px] bg-black"
                                        />
                                    )}

                                    <div className="flex items-baseline gap-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                                        <span className="font-mono text-[11px] font-semibold tracking-[0.18em]">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                        <span className="text-sm lg:text-base font-semibold uppercase tracking-[0.04em]">
                                            {step.title}
                                        </span>
                                    </div>

                                    <span
                                        aria-hidden="true"
                                        className={`font-mono text-xs transition-all duration-300 ${
                                            isActive
                                                ? "opacity-100 translate-x-0"
                                                : "opacity-0 -translate-x-2"
                                        }`}>
                                        →
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Step Reading Pane */}
                    <div className="md:col-span-7 md:pl-10 md:py-6 flex flex-col justify-center min-h-[200px] md:min-h-[260px]">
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
                                    PHASE {String(activeStep + 1).padStart(2, "0")}
                                </div>

                                <h3
                                    className="font-bold uppercase tracking-[-0.035em] leading-[0.98] text-black mb-3.5 sm:mb-4"
                                    style={{
                                        fontSize: "clamp(1.65rem, 4.5vw, 2.5rem)",
                                    }}>
                                    {activeData.title}
                                </h3>

                                <p className="text-sm sm:text-base md:text-lg leading-relaxed text-black/75 max-w-xl">
                                    {activeData.description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </CardShell>
    );
}