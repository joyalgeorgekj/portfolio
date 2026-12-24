import CardShell from "@/components/layout/CardShell";
import { CAPABILITIES } from "@/data/portfolio";

export default function WhatWeBuildCard() {
    return (
        <CardShell
            theme="offwhite"
            topLeft="CAPABILITIES"
            topRight="PLAIN ENGLISH SCOPE"
            bottomLeft="END TO END DELIVERY"
            bottomRight={
                <span className="hidden sm:inline">FREELANCE AND CONTRACT</span>
            }>
            <div className="max-w-5xl mx-auto">
                <h2
                    className="font-bold uppercase tracking-[-0.04em] leading-[0.94] text-black mb-6 sm:mb-8"
                    style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}>
                    WHAT WE BUILD
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 border-t border-black/15">
                    {CAPABILITIES.map((item, idx) => (
                        <div
                            key={item.index}
                            className={`py-4 sm:py-5 border-b border-black/15 ${
                                idx % 2 === 0
                                    ? "md:pr-8 md:border-r"
                                    : "md:pl-8"
                            }`}>
                            <div className="flex items-baseline gap-3 mb-2">
                                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-black/50">
                                    {item.index}
                                </span>
                                <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-black">
                                    {item.title}
                                </h3>
                            </div>
                            <p className="text-xs sm:text-sm text-black/75 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </CardShell>
    );
}