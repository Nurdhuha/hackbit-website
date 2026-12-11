"use client";

import React from "react";
import Container from "@/components/ui/Container";
import { studioData } from "@/config/studio-data";
import { useLocale } from "@/context/LocaleContext";

export default function TechStack() {
    const { dict } = useLocale();
    // Each half repeats twice so -50% translates seamlessly on wide viewports
    const halfTrack = [...studioData.techStack, ...studioData.techStack];
    const fullTrack = [...halfTrack, ...halfTrack];

    return (
        <section className="py-16 bg-black border-y border-neutral-900 overflow-hidden relative">
            <Container>
                <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12 mb-12 border-l-2 border-brand-green/30 pl-6">
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-green mb-2">
                            {dict.techStack.eyebrow}
                        </h3>
                        <p className="text-white text-2xl font-light tracking-tight italic opacity-80">
                            {dict.techStack.subtitle}
                        </p>
                    </div>
                </div>
            </Container>

            {/* Edge-faded seamless infinite marquee */}
            <div
                className="relative flex overflow-hidden"
                style={{
                    maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
                    WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
                }}
            >
                <div className="flex w-max items-center whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
                    {fullTrack.map((tech, i) => (
                        <div key={i} className="flex items-center gap-8 px-4 group">
                            <span
                                className="text-3xl sm:text-4xl font-black tracking-tighter text-neutral-700 transition-all duration-300 cursor-default group-hover:scale-105"
                                style={
                                    {
                                        "--hover-color": tech.color,
                                    } as React.CSSProperties
                                }
                            >
                                <span className="group-hover:text-(--hover-color) transition-colors duration-300">
                                    {tech.name}
                                </span>
                            </span>
                            <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 group-hover:bg-brand-green/60 transition-colors duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
