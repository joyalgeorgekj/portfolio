const THEMES = {
    white: {
        surface: "bg-white text-black",
        border: "border-black/15",
        muted: "text-black/60",
    },
    offwhite: {
        surface: "bg-[#F5F5F3] text-black",
        border: "border-black/15",
        muted: "text-black/60",
    },
    dark: {
        surface: "bg-[#121212] text-white",
        border: "border-white/20",
        muted: "text-white/60",
    },
};

export default function CardShell({
    theme = "white",
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
    bottomBorder = false,
    children,
}) {
    const t = THEMES[theme] || THEMES.white;

    return (
        <div
            className={`relative w-full h-full flex flex-col justify-between overflow-y-auto ${t.surface}`}>
            {/* Top Hairline Bar */}
            <div className="w-full px-5 sm:px-8 md:px-12 pt-5 sm:pt-6 shrink-0">
                <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-4 sm:pb-5 border-b ${t.border} text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] ${t.muted}`}>
                    <span>{topLeft}</span>
                    <span>{topRight}</span>
                </div>
            </div>

            {/* Body */}
            <div className="w-full px-5 sm:px-8 md:px-12 my-auto py-6 sm:py-8">
                {children}
            </div>

            {/* Bottom Hairline Bar */}
            <div className="w-full px-5 sm:px-8 md:px-12 pb-5 sm:pb-6 shrink-0">
                <div
                    className={`flex flex-wrap items-center justify-between gap-4 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] ${
                        bottomBorder ? `pt-4 sm:pt-5 border-t ${t.border}` : ""
                    }`}>
                    <span className={t.muted}>{bottomLeft}</span>
                    <div className={t.muted}>{bottomRight}</div>
                </div>
            </div>
        </div>
    );
}