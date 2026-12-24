"use client";

import { motion, AnimatePresence } from "framer-motion";
import CardShell from "@/components/layout/CardShell";
import { EASE_SWISS } from "@/data/portfolio";

export default function ProjectCard({
    project,
    index,
    total,
    activeStep = 0,
    onSelectStep,
}) {
    const isDark = project.theme !== "offwhite";
    const borderClass = isDark ? "border-white/15" : "border-black/15";
    const mutedClass = isDark ? "text-white/50" : "text-black/50";
    const bodyClass = isDark ? "text-white/80" : "text-black/75";
    const activeTextClass = isDark ? "text-white" : "text-black";
    const inactiveTextClass = isDark
        ? "text-white/45 hover:text-white/80"
        : "text-black/45 hover:text-black/80";
    const indicatorClass = isDark ? "bg-white" : "bg-black";
    const pillClass = isDark
        ? "border-white/30 text-white hover:bg-white hover:text-black"
        : "border-black/30 text-black hover:bg-black hover:text-white";

    const sections = [
        { num: "01", label: "PROBLEM", text: project.problem },
        { num: "02", label: "APPROACH", text: project.approach },
        { num: "03", label: "OUTCOME", text: project.outcome },
    ];

    const safeStep = Math.min(sections.length - 1, Math.max(0, activeStep));
    const current = sections[safeStep];
    const isLastStep = safeStep === sections.length - 1;
    const isLastProject = index === total;

    return (
        <CardShell
            theme={isDark ? "dark" : "offwhite"}
            topLeft={`PROJECT ${String(index).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
            topRight={project.category}
            bottomLeft={project.footerLeft}
            bottomBorder
            bottomRight={
                <span className="font-mono">
                    {isLastStep
                        ? isLastProject
                            ? "NEXT SECTION ↓"
                            : "NEXT PROJECT ↓"
                        : `SCROLL: ${sections[safeStep + 1].label} ↓`}
                </span>
            }>
            <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
                {/* Left Column: Title, Summary & Primary Action */}
                <div className="md:col-span-6 flex flex-col justify-center">
                    <div
                        className={`font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] mb-2.5 sm:mb-3 ${mutedClass}`}>
                        CASE STUDY {String(index).padStart(2, "0")}
                    </div>

                    <h2
                        className="font-bold uppercase tracking-[-0.045em] leading-[0.92] mb-3.5 sm:mb-5 break-words"
                        style={{ fontSize: "clamp(2rem, 5.2vw, 4.25rem)" }}>
                        <a
                            href={project.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-baseline gap-2.5 transition-opacity hover:opacity-80">
                            <span>{project.title}</span>
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-[0.42em] h-[0.42em] shrink-0 opacity-45 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1">
                                <path d="M7 17 17 7" />
                                <path d="M7 7h10v10" />
                            </svg>
                        </a>
                    </h2>

                    <p
                        className={`text-xs sm:text-sm md:text-base leading-relaxed max-w-md mb-5 sm:mb-7 ${bodyClass}`}>
                        {project.summary}
                    </p>
                </div>

                {/* Right Column: Scroll-Synced Swiss Dossier */}
                <div
                    className={`md:col-span-6 md:pl-10 md:border-l ${borderClass} flex flex-col justify-center`}>
                    {/* 3-Step Tab Switcher */}
                    <div
                        role="tablist"
                        aria-label={`${project.title} breakdown`}
                        className={`grid grid-cols-3 border-b ${borderClass}`}>
                        {sections.map((sec, idx) => {
                            const isActive = safeStep === idx;

                            return (
                                <button
                                    key={sec.label}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => onSelectStep?.(idx)}
                                    className={`relative py-3 text-left outline-none cursor-pointer transition-colors duration-200 ${
                                        isActive
                                            ? activeTextClass
                                            : inactiveTextClass
                                    }`}>
                                    <span className="block font-mono text-[9px] sm:text-[10px] tracking-[0.18em] opacity-60 mb-0.5">
                                        {sec.num}
                                    </span>
                                    <span className="block font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em]">
                                        {sec.label}
                                    </span>

                                    {isActive && (
                                        <motion.span
                                            layoutId={`project-tab-${project.id}`}
                                            transition={{
                                                duration: 0.35,
                                                ease: EASE_SWISS,
                                            }}
                                            className={`absolute bottom-0 left-0 right-0 h-[2px] ${indicatorClass}`}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Fixed-Height Reading Pane */}
                    <div className="pt-5 sm:pt-7 min-h-[155px] sm:min-h-[185px] md:min-h-[210px] flex flex-col justify-between">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={safeStep}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{
                                    duration: 0.24,
                                    ease: EASE_SWISS,
                                }}>
                                <p
                                    className={`text-sm sm:text-base md:text-lg leading-relaxed ${activeTextClass}`}>
                                    {current.text}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Step Progress Dots & Manual Advance */}
                        <div className="pt-5 flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                                {sections.map((sec, idx) => (
                                    <span
                                        key={sec.label}
                                        aria-hidden="true"
                                        className={`h-1 rounded-full transition-all duration-300 ${indicatorClass} ${
                                            safeStep === idx
                                                ? "w-5 opacity-100"
                                                : "w-1.5 opacity-25"
                                        }`}
                                    />
                                ))}
                            </div>

                            {!isLastStep && (
                                <button
                                    type="button"
                                    onClick={() => onSelectStep?.(safeStep + 1)}
                                    className={`font-mono text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${inactiveTextClass}`}>
                                    NEXT: {sections[safeStep + 1].label} →
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </CardShell>
    );
}
