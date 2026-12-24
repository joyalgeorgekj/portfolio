"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function StickyCardWrapper({
    id,
    isLast = false,
    zIndex,
    children,
}) {
    const trackRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: trackRef,
        offset: ["start start", "end start"],
    });

    // 0 -> 0.33: dwell zone (card stays completely still & unobstructed)
    // 0.33 -> 1: next card slides up, so this card scales down and dims
    const scale = useTransform(
        scrollYProgress,
        [0, 0.33, 1],
        isLast ? [1, 1, 1] : [1, 1, 0.92]
    );

    const y = useTransform(
        scrollYProgress,
        [0, 0.33, 1],
        isLast ? ["0%", "0%", "0%"] : ["0%", "0%", "-2.5%"]
    );

    const dimOpacity = useTransform(
        scrollYProgress,
        [0, 0.33, 1],
        isLast ? [0, 0, 0] : [0, 0, 0.45]
    );

    return (
        <div
            id={id}
            ref={trackRef}
            className={`relative w-full snap-start snap-always ${
                isLast ? "h-[120vh]" : "h-[150vh]"
            }`}
            style={{ zIndex }}>
            <div className="sticky top-0 h-screen w-full flex items-center justify-center p-2 sm:p-3">
                <motion.section
                    style={{
                        scale,
                        y,
                        transformOrigin: "top center",
                        willChange: "transform",
                    }}
                    className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                    {children}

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