"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { useLocale } from "@/context/LocaleContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface PricingCardProps {
    name: string;
    price: string;
    originalPrice?: string;
    description: string;
    features: string[];
    highlight: boolean;
    badge?: string;
    isPromo?: boolean;
}

export default function PricingCard({
    name,
    price,
    originalPrice,
    description,
    features,
    highlight,
    badge,
    isPromo,
}: PricingCardProps) {
    const { dict } = useLocale();
    const cardRef = useRef<HTMLDivElement>(null);

    const waText = dict.pricing.whatsappTemplate.replace("{planName}", name);
    const isCustomPrice = price === dict.pricing.customPriceLabel;

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className={`group relative flex flex-col p-6 sm:p-8 rounded-2xl border transition-colors duration-200 ${
                highlight
                    ? "bg-[#0f1012] border-[#262a31] hover:border-brand-green/45 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] z-10"
                    : "bg-[#0b0c0f] border-[#202226] hover:border-[#2e3239]"
            }`}
        >
            {/* Subtle Border Beam for highlighted plan */}
            {highlight && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl border-beam"
                />
            )}

            {/* Pointer-tracking surface spotlight without React re-renders */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background:
                        "radial-gradient(420px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(118, 253, 15, 0.08), transparent 70%)",
                }}
            />

            <div className="relative z-10 mb-5 sm:mb-7">
                {badge && (
                    <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 mb-4 font-mono text-[10px] font-medium rounded-full uppercase tracking-[0.14em] ${
                            isPromo
                                ? "bg-brand-green text-black"
                                : "bg-[#15171a] text-[#b0b0ba] border border-[#262930]"
                        }`}
                    >
                        {isPromo && <Sparkles className="w-3 h-3" />}
                        {badge}
                    </span>
                )}
                <h3 className={`text-base sm:text-lg font-medium mb-2 ${highlight ? "text-brand-green" : "text-[#f4f4f5]"}`}>
                    {name}
                </h3>
                <div className="flex flex-col gap-0.5">
                    {originalPrice && (
                        <span className="text-xs sm:text-sm text-neutral-600 line-through decoration-neutral-700 font-medium tabular-nums">
                            {originalPrice}
                        </span>
                    )}
                    {price && (
                        <div className="flex flex-col gap-1">
                            {!isCustomPrice && (
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#a1a1aa]">
                                    {dict.pricing.startingLabel}
                                </span>
                            )}
                            <div className="flex items-baseline gap-1.5 flex-wrap">
                                <span className="font-display text-3xl sm:text-4xl font-semibold text-[#f4f4f5] tracking-[-0.03em] tabular-nums">{price}</span>
                                {!isCustomPrice && (
                                    <span className="text-[#a1a1aa] text-xs sm:text-sm">{dict.pricing.perProjectSuffix}</span>
                                )}
                            </div>
                            {!isCustomPrice && (
                                <span className="text-xs text-[#a1a1aa] mt-0.5">
                                    {dict.pricing.apiCostNote}
                                </span>
                            )}
                        </div>
                    )}
                    {!price && (
                        <div className="flex items-baseline gap-1">
                            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#f4f4f5] tracking-[-0.03em]">{dict.pricing.customPriceLabel}</span>
                        </div>
                    )}
                </div>
                <p className="mt-3 sm:mt-4 text-sm text-[#b0b0ba] leading-[1.65]">
                    {description}
                </p>
            </div>

            <ul className="relative z-10 space-y-2.5 sm:space-y-4 mb-5 sm:mb-8 flex-1">
                {features.map((feature, i) => (
                    <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -22, clipPath: "inset(0% 100% 0% 0%)" }}
                        whileInView={{ opacity: 1, x: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.48, delay: i * 0.055, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-neutral-300"
                    >
                        <div
                            className={`flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full shrink-0 mt-0.5 ${
                                highlight ? "bg-brand-green/15 text-brand-green" : "bg-neutral-800 text-neutral-500"
                            }`}
                        >
                            <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={3} />
                        </div>
                        <span>{feature}</span>
                    </motion.li>
                ))}
            </ul>

            <Button
                href={buildWhatsAppUrl(dict.global.whatsappNumber, waText)}
                variant={highlight ? "primary" : "outline"}
                className={`relative z-10 w-full justify-center text-sm ${
                    highlight ? "bg-brand-green! text-black! hover:bg-brand-green/90! font-bold!" : ""
                }`}
            >
                {dict.pricing.ctaLabel}
            </Button>
            <p className="relative z-10 mt-3 text-center text-xs text-[#a1a1aa]">
                {dict.pricing.ctaNote}
            </p>
        </div>
    );
}
