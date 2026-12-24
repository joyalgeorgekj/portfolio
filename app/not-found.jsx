import Link from "next/link";
import { SITE_META } from "@/data/portfolio";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-black text-white flex flex-col justify-between p-6 sm:p-10 md:p-14 selection:bg-white selection:text-black">
            <div className="flex items-center justify-between pb-5 border-b border-white/25 text-[11px] font-medium uppercase tracking-[0.18em]">
                <span>PAGE NOT FOUND</span>
                <span className="text-white/50">{SITE_META.fullName}</span>
            </div>

            <div className="my-auto text-center">
                <h1
                    className="font-bold uppercase tracking-[-0.05em] leading-none"
                    style={{ fontSize: "clamp(5rem, 22vw, 18rem)" }}>
                    404
                </h1>
                <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.18em] text-white/60">
                    PAGE NOT FOUND.
                </p>
                <div className="mt-8">
                    <Link
                        href="/"
                        className="inline-block px-6 py-2.5 rounded-full border border-white text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-white hover:text-black transition-colors">
                        RETURN HOME
                    </Link>
                </div>
            </div>

            <div className="pt-5 border-t border-white/25 text-[11px] uppercase tracking-[0.18em] text-white/40">
                {SITE_META.fullName}, {SITE_META.year}
            </div>
        </main>
    );
}