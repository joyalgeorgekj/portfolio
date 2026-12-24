"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CardShell from "@/components/layout/CardShell";
import { EASE_SWISS } from "@/data/portfolio";

const GRID_TEMPLATES = {
    default: "md:grid-cols-[1fr_1fr_1fr]",
    0: "md:grid-cols-[2.2fr_0.9fr_0.9fr]",
    1: "md:grid-cols-[0.9fr_2.2fr_0.9fr]",
    2: "md:grid-cols-[0.9fr_0.9fr_2.2fr]",
};

export default function ProjectCard({ project, index, total }) {
    const [activeIdx, setActiveIdx] = useState(null);

    const isDark = project.theme !== "offwhite";
    const borderClass = isDark ? "border-white/20" : "border-black/15";
    const divideClass = isDark ? "divide-white/20" : "divide-black/15";
    const labelClass = isDark ? "text-white/50" : "text-black/50";
    const activeLabelClass = isDark ? "text-white" : "text-black";
    const bodyClass = isDark ? "text-white/75" : "text-black/75";
    const activeBodyClass = isDark ? "text-white" : "text-black";
    const summaryClass = isDark ? "text-white/75" : "text-black/75";
    const activeBgClass = isDark ? "md:bg-white/[0.04]" : "md:bg-black/[0.03]";
    const underlineClass = isDark ? "bg-white" : "bg-black";

    const columns = [
        { num: "01", label: "PROBLEM", text: project.problem },
        { num: "02", label: "APPROACH", text: project.approach },
        { num: "03", label: "OUTCOME", text: project.outcome },
    ];

    const gridTemplate =
        activeIdx === null ? GRID_TEMPLATES.default : GRID_TEMPLATES[activeIdx];

    return (
        <CardShell
            theme={isDark ? "dark" : "offwhite"}
            topLeft={`PROJECT ${String(index).padStart(2, "0")} OF ${String(total).padStart(2, "0")}`}
            topRight={project.category}
            bottomLeft={project.footerLeft}
            bottomBorder
            bottomRight={
                <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative py-1 font-semibold transition-colors">
                    <span className="relative z-10">VIEW ON GITHUB</span>
                    <span
                        className={`absolute bottom-0 left-0 w-0 h-[1.5px] ${underlineClass} transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full`}
                    />
                </a>
            }>
            <div className="max-w-5xl mx-auto w-full flex flex-col justify-center">
                {/* Interactive Project Heading & Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.65, ease: EASE_SWISS }}
                    className="mb-4 sm:mb-7 md:mb-8">
                    <h2
                        className="font-bold uppercase tracking-[-0.04em] leading-[0.94] mb-2.5 sm:mb-4 break-words"
                        style={{ fontSize: "clamp(1.75rem, 5.2vw, 4.5rem)" }}>
                        <a
                            href={project.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-baseline gap-2.5 sm:gap-4 transition-opacity hover:opacity-85">
                            <span className="relative">
                                {project.title}
                                <span
                                    className={`absolute -bottom-1 left-0 w-0 h-[2px] ${underlineClass} transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full`}
                                />
                            </span>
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
                        className={`text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl ${summaryClass}`}>
                        {project.summary}
                    </p>
                </motion.div>

                {/* Fixed-Height 3-Column Swiss Grid (zero vertical shift) */}
                <div
                    onMouseLeave={() => setActiveIdx(null)}
                    className={`grid grid-cols-1 ${gridTemplate} md:h-[230px] border-t ${borderClass} divide-y md:divide-y-0 md:divide-x ${divideClass} transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}>
                    {columns.map((col, idx) => {
                        const isActive = activeIdx === idx;
                        const isDimmed =
                            activeIdx !== null && activeIdx !== idx;

                        return (
                            <div
                                key={col.label}
                                tabIndex={0}
                                onMouseEnter={() => setActiveIdx(idx)}
                                onFocus={() => setActiveIdx(idx)}
                                onBlur={() => setActiveIdx(null)}
                                className={`outline-none cursor-default overflow-hidden py-2.5 sm:py-3.5 md:p-5 transition-[background-color,opacity] duration-300 ${
                                    isActive
                                        ? activeBgClass
                                        : isDimmed
                                          ? "md:opacity-35"
                                          : "opacity-100"
                                }`}>
                                <div
                                    className={`flex items-center justify-between gap-2 mb-1.5 sm:mb-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                                        isActive ? activeLabelClass : labelClass
                                    }`}>
                                    <div className="flex items-center gap-2">
                                        <span>{col.num}</span>
                                        <span>{col.label}</span>
                                    </div>
                                    <span
                                        aria-hidden="true"
                                        className={`hidden md:inline-block w-1.5 h-1.5 rounded-full transition-opacity duration-300 ${
                                            isDark ? "bg-white" : "bg-black"
                                        } ${isActive ? "opacity-100" : "opacity-0"}`}
                                    />
                                </div>

                                <p
                                    className={`text-[11px] sm:text-xs md:text-sm lg:text-[15px] leading-snug sm:leading-relaxed transition-colors duration-300 ${
                                        isActive ? activeBodyClass : bodyClass
                                    }`}>
                                    {col.text}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </CardShell>
    );
}