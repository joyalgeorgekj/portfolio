export const EASE_SWISS = [0.22, 1, 0.36, 1];

export const SITE_META = {
    brandShort: "KJ",
    fullName: "JOYAL GEORGE K J",
    role: "INDEPENDENT SOFTWARE BUILDER",
    location: "KOCHI, KERALA, INDIA",
    email: "joyalgeorgekj@duck.com",
    github: "https://github.com/joyalgeorgekj",
    year: "2027",
    linkedin: "https://linkedin.com/in/joyalgeorgekj",
    resume: "/Joyal_George_K_J-Software_Developer.pdf"
};

export const HERO_LINES = ["JOYAL", "GEORGE", "K J"];

export const NAV_ITEMS = [
    { label: "HOME", target: "home" },
    { label: "WORKS", target: "works" },
    { label: "APPROACH", target: "approach" },
    { label: "CAPABILITIES", target: "capabilities" },
];

export const PROJECTS = [
    {
        id: "labeled-cli",
        index: "01",
        title: "LABELED CLI",
        category: "Linux Utility",
        scope: "Open Source Tool",
        theme: "dark",
        summary:
            "A lightweight Linux package install manager that lets users tag installed packages with custom labels so they can cleanly remove them later without leaving clutter behind.",
        problem:
            "Removing multi-package setups on Linux often leaves orphaned dependencies behind or risks breaking unrelated tools. Standard package managers track individual packages rather than the project or experiment they were installed for, making clean teardown tedious.",
        approach:
            "Tag packages with simple human labels at install time and track them in a minimal local manifest. Labeled CLI wraps the native Linux package manager without replacing it, keeping every installation transparent and easy to audit.",
        outcome:
            "Fast, predictable package cleanup across Linux workstations with zero background bloat. Entire groups of experimental or project-specific packages can be removed cleanly with a single labeled command.",
        linkUrl: "https://github.com/hermetic-code/labeled-cli",
        footerLeft: "PUBLIC OPEN SOURCE RELEASE",
    },
    {
        id: "melodri",
        index: "02",
        title: "MELODRI",
        category: "Media Pipeline",
        scope: "Personal Project",
        theme: "dark",
        summary:
            "A media processing pipeline that uses Gemini 3 as a reasoning engine to accurately identify soundtracks hidden inside noisy video and audio files.",
        problem:
            "Standard audio fingerprinting fails when background speech, ambient noise, or heavy compression artifacts obscure the underlying music. Real world recordings rarely match clean studio reference tracks.",
        approach:
            "Preprocess incoming video and audio streams into clean segments and route structured acoustic cues through Gemini 3. Instead of relying solely on rigid hash matching, the pipeline reasons over partial melodies, lyrical fragments, and acoustic context.",
        outcome:
            "Reliable soundtrack identification across degraded, real world recordings. The modular pipeline keeps audio preparation and reasoning cleanly separated so each stage can be tuned independently.",
        linkUrl: "https://github.com/joyalgeorgekj/melodri",
        footerLeft: "PERSONAL ENGINEERING BUILD",
    },
    {
        id: "patchmyresume",
        index: "03",
        title: "PATCHMY\u200BRESUME",
        category: "Web Application",
        scope: "Personal Product",
        theme: "dark",
        summary:
            "An ATS-proof resume tailoring tool using Gemini AI to align user resumes against specific job descriptions, built with Next.js, Appwrite, and TypeScript.",
        problem:
            "Qualified candidates get filtered out by automated tracking systems when their resumes miss phrasing or structural alignment with a job description. Meanwhile, generic AI writing tools often distort or fabricate experience.",
        approach:
            "Parse job requirements and tailor resume phrasing with Gemini AI while preserving truthful experience inside a clean, ATS-readable layout. Built with Next.js, Appwrite, and TypeScript for reliable authentication, document persistence, and predictable formatting.",
        outcome:
            "Fast, structured resume revisions ready for direct submission. Applicants align their real background with each role in minutes without sacrificing honesty or document clarity.",
        linkUrl: "https://github.com/joyalgeorgekj/patchmyresume",
        footerLeft: "CLIENT PRODUCTION WORK REMAINS PRIVATE UNDER NDA",
    },
];

export const APPROACH_STEPS = [
    {
        index: "01",
        title: "MARKET RESEARCH",
        description:
            "After you share your requirements, we study the market and real user context before writing code.",
    },
    {
        index: "02",
        title: "FEASIBILITY STUDY",
        description:
            "We validate technical scope, real constraints, and practical trade offs so the plan holds up in production.",
    },
    {
        index: "03",
        title: "END TO END DELIVERY",
        description:
            "We take full ownership from architecture through launch until every goal in your proposal is met.",
    },
    {
        index: "04",
        title: "LONG TERM STEWARDSHIP",
        description:
            "We continue managing and improving the system for as long as you need us. If you ever choose another team, we hand over the project and complete documentation cleanly so your product keeps growing.",
    },
];

export const CAPABILITIES = [
    {
        index: "01",
        title: "Websites",
        description:
            "Fast, editorial, and business websites built for clarity.",
    },
    {
        index: "02",
        title: "Web Applications",
        description:
            "Custom internal tools, portals, and full software products.",
    },
    {
        index: "03",
        title: "Desktop Applications",
        description: "Lightweight, dependable software built for daily work.",
    },
    {
        index: "04",
        title: "Mobile Applications",
        description: "Practical mobile apps designed for real world use.",
    },
    {
        index: "05",
        title: "Workflows and Automations",
        description: "Custom pipelines that remove repetitive manual tasks.",
    },
    {
        index: "06",
        title: "Hardware and Software Proposals",
        description:
            "Combined hardware and software builds accepted within a clear, limited scope.",
    },
];

export function buildResumeText() {
    return [
        SITE_META.fullName,
        "Independent Software Builder",
        `Location: ${SITE_META.location}`,
        `Email: ${SITE_META.email}`,
        `GitHub: ${SITE_META.github}`,
        "",
        "THE APPROACH",
        "We treat every project we build with real care. We do not deliver software and walk away.",
        ...APPROACH_STEPS.map(
            (s) => `${s.index}. ${s.title}: ${s.description}`
        ),
        "",
        "SELECTED OPEN SOURCE AND PERSONAL WORK",
        ...PROJECTS.map(
            (p) =>
                `${p.index}. ${p.title.replace("\u200B", "")} (${p.category}): ${p.summary}`
        ),
        "Note: Commercial client projects are omitted due to confidentiality agreements.",
        "",
        "WHAT WE BUILD",
        ...CAPABILITIES.map((c) => `${c.index}. ${c.title}: ${c.description}`),
    ].join("\n");
}

export const STACK_ITEMS = [
    "JAVASCRIPT",
    "TYPESCRIPT",
    "REACT",
    "NEXT.JS",
    "TAILWIND CSS",
    "NODE.JS",
    "FRAMER MOTION",
    "APPWRITE",
    "LINUX",
    "GIT",
];

export const SOCIAL_LINKS = [
    {
        id: "github",
        label: "GitHub",
        href: "https://github.com/joyalgeorgekj",
        bg: "#181717",
    },
    {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com/in/joyalgeorgekj",
        bg: "#0A66C2",
    },
    {
        id: "instagram",
        label: "Instagram",
        href: "https://instagram.com/joyalgeorgekj",
        bg: "#E1306C",
    },
    {
        id: "email",
        label: "Email",
        href: "mailto:hello@joyalgeorgekj.com",
        bg: "#EA4335",
    },
];