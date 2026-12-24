"use client";

import { motion } from "framer-motion";
import { EASE_SWISS, HERO_LINES, NAV_ITEMS, SITE_META } from "@/data/portfolio";
import Magnetic from "@/components/ui/Magnetic";
import StackRibbon from "@/components/ui/StackRibbon";
import FloatingSocials from "@/components/ui/FloatingIcons";

export default function HeroCard({ onNavigate, ready = true }) {
    return (
        <div className="relative w-full h-full bg-white text-black flex flex-col justify-between select-none">
            {/* Top Minimal Navigation Bar */}
            <motion.header
                initial={{ opacity: 0, y: -8 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.7, delay: 0.55, ease: EASE_SWISS }}
                className="w-full px-5 sm:px-8 md:px-12 pt-5 sm:pt-6">
                <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-black/15">
                    {/* Brand Logo Link with Underline Reveal */}
                    <button
                        type="button"
                        onClick={() => onNavigate("home")}
                        className="group relative text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] py-1 transition-colors duration-300">
                        <span className="relative z-10">
                            {SITE_META.brandShort}
                        </span>
                        <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 ease-[0.22,1,0.36,1] group-hover:w-full" />
                    </button>

                    {/* Desktop Navigation with Smooth Underlines */}
                    <nav
                        aria-label="Primary Navigation"
                        className="hidden md:flex items-center gap-8">
                        {NAV_ITEMS.map((item) => (
                            <button
                                key={item.label}
                                type="button"
                                onClick={() => onNavigate(item.target)}
                                className="group relative text-[11px] font-medium uppercase tracking-[0.16em] text-black/70 hover:text-black transition-colors duration-300 py-1">
                                <span className="relative z-10">
                                    {item.label}
                                </span>
                                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 ease-[0.22,1,0.36,1] group-hover:w-full" />
                            </button>
                        ))}
                    </nav>

                    {/* Mobile & Call to Action Controls */}
                    <div className="flex items-center gap-4">
                        <Magnetic strength={0.35}>
                            <button
                                type="button"
                                onClick={() => onNavigate("contact")}
                                className="px-4 py-1.5 rounded-full border border-black text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-black cursor-pointer">
                                CONTACT
                            </button>
                        </Magnetic>
                    </div>
                </div>
            </motion.header>

            {/* Centered 3-Line Massive Display Headline */}
            <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 text-center">
                <FloatingSocials ready={ready} />

                <h1
                    aria-label={SITE_META.fullName}
                    className="font-bold uppercase tracking-[-0.045em] leading-[0.88] text-black"
                    style={{ fontSize: "clamp(3.25rem, 12.5vw, 11.75rem)" }}>
                    {HERO_LINES.map((line, idx) => (
                        <span
                            key={line}
                            className="block overflow-hidden py-[0.02em]">
                            <motion.span
                                className="block"
                                initial={{ y: "100%" }}
                                animate={ready ? { y: "0%" } : { y: "100%" }}
                                transition={{
                                    duration: 0.85,
                                    delay: 0.08 + idx * 0.12,
                                    ease: EASE_SWISS,
                                }}>
                                {line}
                            </motion.span>
                        </span>
                    ))}
                </h1>
            </div>

            {/* Bottom Stack Ribbon + Micro-Copy Bar */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.7, delay: 0.72, ease: EASE_SWISS }}
                className="w-full">
                <StackRibbon speed={1} />

                <div className="w-full px-5 sm:px-8 md:px-12 py-4 sm:py-5 flex items-center justify-between text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-black/65">
                    <span>{SITE_META.role}</span>
                    <span className="text-black font-semibold">
                        PLEASE SCROLL...
                    </span>
                </div>
            </motion.div>
        </div>
    );
}
