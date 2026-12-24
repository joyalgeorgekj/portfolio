import CardShell from "@/components/layout/CardShell";
import { APPROACH_STEPS, SITE_META } from "@/data/portfolio";

export default function HowWeWorkCard() {
    return (
        <CardShell
            theme="white"
            topLeft="APPROACH"
            topRight="FREELANCE AND CONTRACT"
            bottomLeft="LONG TERM OWNERSHIP"
            bottomRight={
                <span className="hidden sm:inline">{SITE_META.location}</span>
            }>
            <div className="max-w-5xl mx-auto">
                <h2
                    className="font-bold uppercase tracking-[-0.04em] leading-[0.94] text-black mb-4 sm:mb-5"
                    style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}>
                    WE STAY WITH THE WORK
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-black/75 max-w-2xl leading-relaxed mb-6 sm:mb-8">
                    We treat every project we build with long term care. We do
                    not deliver software and walk away.
                </p>

                <div className="border-t border-black/15">
                    {APPROACH_STEPS.map((step) => (
                        <div
                            key={step.index}
                            className="grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 py-3.5 sm:py-4 border-b border-black/15 items-baseline">
                            <span className="md:col-span-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50">
                                {step.index}
                            </span>
                            <h3 className="md:col-span-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-black">
                                {step.title}
                            </h3>
                            <p className="md:col-span-7 text-xs sm:text-sm text-black/75 leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </CardShell>
    );
}