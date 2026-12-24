import CardShell from "@/components/layout/CardShell";

export default function ProjectCard({ project, index, total }) {
    const isDark = project.theme !== "offwhite";
    const borderClass = isDark ? "border-white/20" : "border-black/15";
    const labelClass = isDark ? "text-white/55" : "text-black/55";
    const bodyClass = isDark ? "text-white/85" : "text-black/80";
    const summaryClass = isDark ? "text-white/80" : "text-black/75";
    const linkClass = isDark
        ? "text-white hover:text-white/65"
        : "text-black hover:text-black/60";

    const rows = [
        { label: "PROBLEM", text: project.problem },
        { label: "APPROACH", text: project.approach },
        { label: "OUTCOME", text: project.outcome },
    ];

    return (
        <CardShell
            theme={isDark ? "dark" : "offwhite"}
            topLeft={`PROJECT ${String(index).padStart(2, "0")} OF ${total}`}
            topRight={project.category}
            bottomLeft={project.footerLeft}
            bottomBorder
            bottomRight={
                <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-semibold underline underline-offset-4 transition-colors ${linkClass}`}>
                    VIEW ON GITHUB
                </a>
            }>
            <div className="max-w-4xl mx-auto w-full">
                <h2
                    className="font-bold uppercase tracking-[-0.04em] leading-[0.92] mb-5 sm:mb-6"
                    style={{ fontSize: "clamp(2.25rem, 7vw, 6rem)" }}>
                    {project.title}
                </h2>

                <p
                    className={`text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mb-8 sm:mb-10 ${summaryClass}`}>
                    {project.summary}
                </p>

                <div className={`border-t ${borderClass}`}>
                    {rows.map((row) => (
                        <div
                            key={row.label}
                            className={`grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-5 sm:py-6 border-b ${borderClass}`}>
                            <h3
                                className={`md:col-span-3 text-xs font-semibold uppercase tracking-[0.18em] ${labelClass}`}>
                                {row.label}
                            </h3>
                            <p
                                className={`md:col-span-9 text-xs sm:text-sm md:text-base leading-relaxed ${bodyClass}`}>
                                {row.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </CardShell>
    );
}