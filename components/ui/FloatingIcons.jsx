"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { EASE_SWISS, SOCIAL_LINKS } from "@/data/portfolio";

// 8 perimeter zones kept clear of the center headline and well above StackRibbon
const SAFE_ZONES = [
    { top: [6, 16], left: [4, 14] },    // Top-left
    { top: [6, 14], left: [22, 34] },   // Upper-left
    { top: [6, 14], left: [62, 74] },   // Upper-right
    { top: [6, 16], left: [82, 92] },   // Top-right
    { top: [34, 46], left: [3, 11] },   // Mid-left
    { top: [34, 46], left: [85, 93] },  // Mid-right
    { top: [54, 64], left: [5, 16] },   // Lower-left (above ribbon)
    { top: [54, 64], left: [80, 91] },  // Lower-right (above ribbon)
];

const rand = (min, max) => min + Math.random() * (max - min);

const SVG_PROPS = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
};

const ICON_MAP = {
    github: (
        <svg {...SVG_PROPS}>
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
    ),
    linkedin: (
        <svg {...SVG_PROPS}>
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect width="4" height="12" x="2" y="9" />
            <circle cx="4" cy="4" r="2" />
        </svg>
    ),
    devto: (
        <svg {...SVG_PROPS}>
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="M7 9v6h1.5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2H7Z" />
            <path d="M13.5 9v6" />
            <path d="M13.5 12h2" />
            <path d="M13.5 9h2.5" />
            <path d="M13.5 15h2.5" />
        </svg>
    ),
    hackerrank: (
        <svg {...SVG_PROPS}>
            <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
            <path d="M9 8v8" />
            <path d="M15 8v8" />
            <path d="M9 12h6" />
        </svg>
    ),
    instagram: (
        <svg {...SVG_PROPS}>
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    ),
    x: (
        <svg {...SVG_PROPS}>
            <path d="M4 4l16 16" />
            <path d="M20 4L4 20" />
        </svg>
    ),
    email: (
        <svg {...SVG_PROPS}>
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
    ),
};

function SocialIcon({ id, label }) {
    if (ICON_MAP[id]) return ICON_MAP[id];

    // Automatic fallback for any new platform not yet in ICON_MAP
    return (
        <span className="font-mono text-[10px] font-bold uppercase tracking-tight">
            {label.slice(0, 2)}
        </span>
    );
}

export default function FloatingSocials({ ready = true }) {
    const [nodes, setNodes] = useState([]);

    useEffect(() => {
        const shuffled = [...SAFE_ZONES].sort(() => Math.random() - 0.5);

        const generated = SOCIAL_LINKS.map((item, idx) => {
            const zone = shuffled[idx % shuffled.length];
            return {
                ...item,
                top: `${rand(zone.top[0], zone.top[1]).toFixed(1)}%`,
                left: `${rand(zone.left[0], zone.left[1]).toFixed(1)}%`,
                driftX: [0, rand(-12, 12), rand(-12, 12), 0],
                driftY: [0, rand(-10, 10), rand(-10, 10), 0],
                duration: rand(7, 11),
                delay: 0.65 + idx * 0.08,
            };
        });

        setNodes(generated);
    }, []);

    if (nodes.length === 0) return null;

    return (
        <div className="pointer-events-none absolute inset-0 z-30 hidden sm:block">
            {nodes.map((node) => {
                const isExternal = node.href.startsWith("http");

                return (
                    <motion.div
                        key={node.id}
                        style={{ top: node.top, left: node.left }}
                        className="absolute"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={
                            ready
                                ? { opacity: 1, scale: 1 }
                                : { opacity: 0, scale: 0.8 }
                        }
                        transition={{
                            duration: 0.6,
                            delay: node.delay,
                            ease: EASE_SWISS,
                        }}>
                        <motion.a
                            href={node.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            aria-label={node.label}
                            title={node.label}
                            animate={{
                                x: node.driftX,
                                y: node.driftY,
                            }}
                            transition={{
                                duration: node.duration,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                backgroundColor: node.bg || "#000000",
                                color: node.fg || "#FFFFFF",
                                willChange: "transform",
                            }}
                            className="pointer-events-auto flex items-center justify-center w-10 h-10 rounded-full shadow-md hover:brightness-110 transition-[filter] duration-200">
                            <SocialIcon id={node.id} label={node.label} />
                        </motion.a>
                    </motion.div>
                );
            })}
        </div>
    );
}