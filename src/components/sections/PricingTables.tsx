"use client";

import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import PricingCard from "@/components/ui/PricingCard";
import { useLocale } from "@/context/LocaleContext";

export default function PricingTables() {
    const { dict } = useLocale();

    return (
        <section id="pricing" className="relative z-10 py-16 sm:py-24 bg-transparent border-t border-[#1c1f24] scroll-mt-20">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#f4f4f5] mb-3 text-balance">
                        {dict.pricing.headerTitle}
                    </h2>
                    <p className="text-[#b0b0ba] leading-[1.65]">{dict.pricing.headerSubtitle}</p>
                </div>

                <div className="max-w-xl mx-auto">
                    {dict.pricing.plans.map((plan, idx) => (
                        <FadeIn key={idx} delay={idx * 0.1}>
                            <PricingCard {...plan} />
                        </FadeIn>
                    ))}
                </div>
            </Container>
        </section>
    );
}
