"use client";

import Navbar from "@/components/sections/Navbar";
import HeroStudio from "@/components/sections/HeroStudio";
import ProblemAgitation from "@/components/sections/ProblemAgitation";
import AutomationExplanation from "@/components/sections/AutomationExplanation";
import SystemPreview from "@/components/sections/SystemPreview";
import PricingTables from "@/components/sections/PricingTables";
import FAQ from "@/components/sections/FAQ";
import FooterStudio from "@/components/sections/FooterStudio";
import FloatingWA from "@/components/FloatingWA";
import { Locale, getDictionary } from "@/dictionaries";
import { LocaleProvider } from "@/context/LocaleContext";

interface HomePageProps {
    locale: Locale;
}

export default function HomePage({ locale }: HomePageProps) {
    const dict = getDictionary(locale);
    const waNumbers = dict.global.whatsappNumber ? [dict.global.whatsappNumber] : [];

    return (
        <LocaleProvider locale={locale}>
            <main
                className="relative min-h-screen bg-luxury-pattern text-[#f4f4f5] selection:bg-brand-green selection:text-black"
                style={{ overflowX: "clip" }}
            >
                {/* Whisper-soft film grain overlay for tactile matte depth */}
                <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 luxury-grain" />
                <Navbar />
                <HeroStudio />
                <ProblemAgitation />
                <AutomationExplanation />
                <SystemPreview />
                <PricingTables />
                <FAQ />
                <FooterStudio />

                {/* Floating WhatsApp with localized message */}
                <FloatingWA
                    whatsappNumbers={waNumbers}
                    message={dict.global.whatsappMessage}
                    tooltipText={dict.floatingWa.tooltip}
                    ariaLabel={dict.floatingWa.ariaLabel}
                    features={{
                        enableFloatingWA: true,
                        waRotator: false,
                    }}
                />
            </main>
        </LocaleProvider>
    );
}
