"use client";

import { useEffect } from "react";
import { SITE_META, PROJECTS } from "@/data/portfolio";

let hasLogged = false;

export default function useConsoleUI() {
    useEffect(() => {
        if (hasLogged || typeof window === "undefined") return;
        hasLogged = true;

        const baseUrl = window.location.origin;

        console.log(
            `%c ${SITE_META.fullName} %c ${SITE_META.role} `,
            "background: #000000; color: #FFFFFF; font-weight: 700; padding: 6px 10px; font-family: sans-serif; letter-spacing: 0.1em;",
            "background: #F5F5F3; color: #000000; font-weight: 500; padding: 6px 10px; font-family: monospace; letter-spacing: 0.08em;"
        );

        console.groupCollapsed("Short Intro");
        console.log(`Hey,

Welcome, and thanks for checking under the hood.

I'm Joyal George K J, a software developer based in Kochi. I focus on building lean, maintainable software that solves real problems, without walking away after launch.

Selected Work
-------------
${PROJECTS.map((p) => `${p.index}. ${p.title.replace("\u200B", "")} : ${p.linkUrl}`).join("\n")}

Sections
--------
Home         : ${baseUrl}/#home
Works        : ${baseUrl}/#works
Approach     : ${baseUrl}/#approach
Capabilities : ${baseUrl}/#capabilities
Contact      : ${baseUrl}/#contact
LLMs         : ${baseUrl}/llms.txt

Connect
-------
GitHub       : ${SITE_META.github}
LinkedIn     : https://linkedin.com/in/joyalgeorgekj
Mail         : ${SITE_META.email}

If you have an idea, a contract proposal, a role in mind, or spotted a bug, I'd genuinely love to hear from you.

Joyal George K J`);
        console.groupEnd();
    }, []);
}