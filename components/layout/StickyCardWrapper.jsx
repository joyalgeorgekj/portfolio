"use client";

import { useRef, useState } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useMotionValueEvent,
} from "framer-motion";

export default function StickyCardWrapper({
    id,
    steps = 1,
    isLast = false,
    zIndex,
    children,
}) {
    const trackRef = useRef(null);
    const markerRefs = useRef([]);
    const [activeStep, setActiveStep] = useState(0);

    const { scrollYProgress } = useScroll({
        target: trackRef,
        offset: ["start start", "end start"],
    });

    // Sync activeStep with scroll position when steps > 1
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (steps <= 1) return;
        const next = Math.min(steps - 1, Math.max(0, Math.round(latest * steps)));
        setActiveStep((prev) => (prev === next ? prev : next));
    });

    const scrollToStep = (idx) => {
        const marker = markerRefs.current[idx];
        if (marker) {
            marker.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    // Hold card still through all steps; only recede once the next card enters
    const exitStart = steps > 1 ? (steps - 1) / steps : 0.33;

    const scale = useTransform(
        scrollYProgress,
        [0, exitStart, 1],
        isLast ? [1, 1, 1] : [1, 1, 0.92]
    );

    const y = useTransform(
        scrollYProgress,
        [0, exitStart, 1],
        isLast ? ["0%", "0%", "0%"] : ["0%", "0%", "-2.5%"]
    );

    const dimOpacity = useTransform(
        scrollYProgress,
        [0, exitStart, 1],
        isLast ? [0, 0, 0] : [0, 0, 0.45]
    );

    return (
        <div
            id={id}
            ref={trackRef}
            className={`relative w-full ${
                steps === 1
                    ? `snap-start snap-always ${isLast ? "h-[120dvh]" : "h-[150dvh]"}`
                    : ""
            }`}
            style={{
                zIndex,
                ...(steps > 1 ? { height: `${steps * 100}dvh` } : {}),
            }}>
            {/* Invisible per-step scroll-snap stops */}
            {steps > 1 && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0">
                    {Array.from({ length: steps }).map((_, idx) => (
                        <div
                            key={idx}
                            ref={(el) => {
                                markerRefs.current[idx] = el;
                            }}
                            className="h-dvh w-full snap-start snap-always"
                        />
                    ))}
                </div>
            )}

            <div className="sticky top-0 h-dvh w-full flex items-center justify-center p-2 sm:p-3">
                <motion.section
                    style={{
                        scale,
                        y,
                        transformOrigin: "top center",
                        willChange: "transform",
                    }}
                    className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                    {typeof children === "function"
                        ? children({ activeStep, scrollToStep })
                        : children}

                    {!isLast && (
                        <motion.div
                            aria-hidden="true"
                            style={{
                                opacity: dimOpacity,
                                willChange: "opacity",
                            }}
                            className="pointer-events-none absolute inset-0 bg-black z-30 rounded-3xl"
                        />
                    )}
                </motion.section>
            </div>
        </div>
    );
}