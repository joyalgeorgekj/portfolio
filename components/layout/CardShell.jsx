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
            className={`relative w-full h-full flex flex-col justify-between overflow-hidden ${t.surface}`}>
            {/* Top Hairline Bar */}
            <div className="w-full px-5 sm:px-8 md:px-12 pt-4 sm:pt-6 shrink-0">
                <div
                    className={`flex items-center justify-between gap-4 pb-3 sm:pb-4 border-b ${t.border} text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] ${t.muted}`}>
                    <span className="truncate">{topLeft}</span>
                    <span className="shrink-0">{topRight}</span>
                </div>
            </div>

            {/* Centered Body (no internal scroll trap) */}
            <div className="flex-1 min-h-0 w-full px-5 sm:px-8 md:px-12 flex flex-col justify-center py-4 sm:py-6">
                {children}
            </div>

            {/* Bottom Hairline Bar */}
            <div className="w-full px-5 sm:px-8 md:px-12 pb-4 sm:pb-6 shrink-0">
                <div
                    className={`flex items-center justify-between gap-4 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] ${
                        bottomBorder ? `pt-3 sm:pt-4 border-t ${t.border}` : ""
                    }`}>
                    <span className={`truncate ${t.muted}`}>{bottomLeft}</span>
                    <div className={`shrink-0 ${t.muted}`}>{bottomRight}</div>
                </div>
            </div>
        </div>
    );
}