"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import Navbar from "@/components/sections/Navbar";
import FooterStudio from "@/components/sections/FooterStudio";
import { Locale, getDictionary } from "@/dictionaries";
import { LocaleProvider } from "@/context/LocaleContext";

interface PrivacyPageProps {
    locale: Locale;
}

export default function PrivacyPage({ locale }: PrivacyPageProps) {
    const dict = getDictionary(locale);
    const homeHref = locale === "en" ? "/en" : "/";

    return (
        <LocaleProvider locale={locale}>
            <main
                className="relative min-h-screen bg-luxury-pattern text-[#f4f4f5] selection:bg-brand-green selection:text-black"
                style={{ overflowX: "clip" }}
            >
                <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 luxury-grain" />
                <Navbar />

                <section className="relative z-10 pt-28 pb-20 sm:pt-32 sm:pb-24">
                    <Container>
                        <div className="max-w-3xl">
                            <Link
                                href={homeHref}
                                className="inline-flex items-center gap-2 min-h-[40px] text-xs sm:text-sm text-[#a1a1aa] hover:text-brand-green transition-colors mb-6"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span>{dict.privacy.backLabel}</span>
                            </Link>

                            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-[#f4f4f5] leading-[1.1] mb-3">
                                {dict.privacy.title}
                            </h1>
                            <p className="font-mono text-xs text-[#71717a] mb-6">
                                {dict.privacy.updatedLabel}
                            </p>
                            <p className="text-sm sm:text-base text-[#b0b0ba] leading-[1.7] mb-10 max-w-[62ch]">
                                {dict.privacy.intro}
                            </p>

                            <div className="border-t border-[#202226] divide-y divide-[#202226]">
                                {dict.privacy.sections.map((section) => (
                                    <div key={section.heading} className="py-6 sm:py-7">
                                        <h2 className="font-display text-lg sm:text-xl font-medium text-[#f4f4f5] mb-2.5">
                                            {section.heading}
                                        </h2>
                                        <p className="text-sm sm:text-[15px] text-[#b0b0ba] leading-[1.7] max-w-[64ch]">
                                            {section.body}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 rounded-2xl bg-[#0f1012] border border-[#202226] px-5 py-4">
                                <p className="text-xs sm:text-sm text-[#b0b0ba] leading-relaxed">
                                    {dict.privacy.contactNote}
                                </p>
                            </div>
                        </div>
                    </Container>
                </section>

                <FooterStudio />
            </main>
        </LocaleProvider>
    );
}
