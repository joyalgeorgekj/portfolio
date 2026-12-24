import { BASE_URL, DESCRIPTION, NAME, TITLE } from "@/constants/basic";

export function websiteStructuredData() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: NAME,
        url: BASE_URL,
        description: `${TITLE} - ${DESCRIPTION}`,
        inLanguage: "en",
    };
}

export function personStructuredData() {
    return {
        "@context": "https://schema.org",
        "@type": "Person",
        name: NAME,
        url: BASE_URL,
        image: BASE_URL + "/og-image.png",
        jobTitle: TITLE,
        sameAs: [
            "https://github.com/joyalgeorgekj",
            "https://linkedin.com/in/joyalgeorgekj",
            "https://www.instagram.com/joyalgeorgekj",
            "https://x.com/joyalgeorgekj",
            "https://www.youtube.com/@joyalgeorgekj",
        ],
        knowsAbout: [
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Frontend Engineering",
            "Web Development",
        ],
    };
}