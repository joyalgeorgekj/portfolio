"use client";

import { useRef, useState } from "react";
import { PROJECTS, APPROACH_STEPS, CAPABILITIES } from "@/data/portfolio";
import StickyCardWrapper from "@/components/layout/StickyCardWrapper";
import HeroCard from "@/components/sections/HeroCard";
import ProjectCard from "@/components/sections/ProjectCard";
import HowWeWorkCard from "@/components/sections/HowWeWorkCard";
import WhatWeBuildCard from "@/components/sections/WhatWeBuildCard";
import DarkFooter from "@/components/sections/DarkFooter";
import Preloader from "@/components/overlays/Preloader";
import useConsoleUI from "@/hooks/useConsoleUI";

export default function PortfolioPage() {
    useConsoleUI();

    const footerRef = useRef(null);
    const [showPreloader, setShowPreloader] = useState(true);
    const [heroReady, setHeroReady] = useState(false);

    const handleNavigate = (target) => {
        const el = document.getElementById(target);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <div
            className="min-h-screen bg-black text-white antialiased selection:bg-white selection:text-black"
            style={{
                fontFamily:
                    '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif',
            }}>
            {showPreloader && (
                <Preloader
                    onSplitStart={() => setHeroReady(true)}
                    onComplete={() => setShowPreloader(false)}
                />
            )}

            <main className="relative w-full bg-black">
                <StickyCardWrapper id="home" zIndex={10}>
                    <HeroCard ready={heroReady} onNavigate={handleNavigate} />
                </StickyCardWrapper>

                {PROJECTS.map((project, idx) => (
                    <StickyCardWrapper
                        key={project.id}
                        id={idx === 0 ? "works" : project.id}
                        steps={3}
                        zIndex={20 + idx}>
                        {({ activeStep, scrollToStep }) => (
                            <ProjectCard
                                project={project}
                                index={idx + 1}
                                total={PROJECTS.length}
                                activeStep={activeStep}
                                onSelectStep={scrollToStep}
                            />
                        )}
                    </StickyCardWrapper>
                ))}

                <StickyCardWrapper
                    id="approach"
                    steps={APPROACH_STEPS.length}
                    zIndex={30}>
                    {({ activeStep, scrollToStep }) => (
                        <HowWeWorkCard
                            activeStep={activeStep}
                            onSelectStep={scrollToStep}
                        />
                    )}
                </StickyCardWrapper>

                <StickyCardWrapper
                    id="capabilities"
                    steps={CAPABILITIES.length}
                    isLast
                    zIndex={40}>
                    {({ activeStep, scrollToStep }) => (
                        <WhatWeBuildCard
                            activeStep={activeStep}
                            onSelectStep={scrollToStep}
                        />
                    )}
                </StickyCardWrapper>
            </main>

            <DarkFooter footerRef={footerRef} />
        </div>
    );
}
