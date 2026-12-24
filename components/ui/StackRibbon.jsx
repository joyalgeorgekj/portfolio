"use client";

import { useRef } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";
import { STACK_ITEMS } from "@/data/portfolio";

function RibbonTrack({
    items,
    direction = -1, // -1 = left, 1 = right
    baseSpeed = .1, // % of track per second
    hoverSpeedFactor = 0.22, // slows to 22% speed on hover
    angle = -2,
    variant = "dark",
    className = "",
}) {
    const xPercent = useRef(direction === 1 ? -50 : 0);
    const speedMultiplier = useRef(1);
    const targetMultiplier = useRef(1);
    const x = useMotionValue(`${xPercent.current}%`);

    useAnimationFrame((_, delta) => {
        // Smoothly interpolate speed toward normal (1) or hovered (hoverSpeedFactor)
        speedMultiplier.current +=
            (targetMultiplier.current - speedMultiplier.current) * 0.08;

        const dt = Math.min(delta / 1000, 0.1);
        xPercent.current +=
            direction * baseSpeed * speedMultiplier.current * dt;

        // Seamless loop wrap between -50% and 0%
        if (xPercent.current <= -50) xPercent.current += 50;
        if (xPercent.current >= 0) xPercent.current -= 50;

        x.set(`${xPercent.current}%`);
    });

    const isDark = variant === "dark";
    const surfaceClass = isDark
        ? "bg-black text-white border-y border-white/15"
        : "bg-[#F5F5F3] text-black border-y border-black/20";
    const dotClass = isDark ? "bg-white/40" : "bg-black/35";

    const track = (
        <div className="flex shrink-0 items-center">
            {items.map((item, idx) => (
                <div key={`${item}-${idx}`} className="flex items-center">
                    <span className="px-5 sm:px-7 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] whitespace-nowrap">
                        {item}
                    </span>
                    <span
                        aria-hidden="true"
                        className={`w-1 h-1 rounded-full shrink-0 ${dotClass}`}
                    />
                </div>
            ))}
        </div>
    );

    return (
        <div
            onMouseEnter={() => {
                targetMultiplier.current = hoverSpeedFactor;
            }}
            onMouseLeave={() => {
                targetMultiplier.current = 1;
            }}
            style={{ transform: `rotate(${angle}deg)` }}
            className={`w-[112%] -ml-[6%] py-2.5 sm:py-3 overflow-hidden select-none cursor-default shadow-sm ${surfaceClass} ${className}`}>
            <motion.div
                className="flex w-max"
                style={{ x, willChange: "transform" }}>
                {track}
                <div aria-hidden="true" className="flex shrink-0">
                    {track}
                </div>
            </motion.div>
        </div>
    );
}

export default function StackRibbon({
    items = STACK_ITEMS,
    speed = 1,
    className = "",
}) {
    return (
        <div
            aria-label="Technology Stack"
            className={`relative w-full overflow-hidden py-5 sm:py-7 ${className}`}>
            {/* Back Ribbon: Off-white, angled +2deg, moving right */}
            <RibbonTrack
                items={items}
                direction={1}
                baseSpeed={speed}
                angle={2}
                variant="light"
                className="relative z-10"
            />

            {/* Front Ribbon: Solid black, angled -2deg, moving left */}
            <RibbonTrack
                items={items}
                direction={-1}
                baseSpeed={speed}
                angle={-2}
                variant="dark"
                className="relative z-20 -mt-5 sm:-mt-6"
            />
        </div>
    );
}