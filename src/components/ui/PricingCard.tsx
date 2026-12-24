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
    const { dict, locale } = useLocale();
    const cardRef = useRef<HTMLDivElement>(null);

    const waText =
        locale === "en"
            ? `Hello Hackbit Studio, I am interested in consulting regarding the ${name} solution.`
            : `Halo Hackbit Studio, saya tertarik untuk konsultasi mengenai solusi ${name}.`;

    const buttonLabel = locale === "en" ? `Select ${name}` : `Pilih ${name}`;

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
            className={`group relative flex flex-col p-5 sm:p-8 rounded-2xl sm:rounded-3xl border transition-all duration-300 ${
                highlight
                    ? "bg-gradient-to-b from-neutral-900 to-neutral-950 border-brand-green/35 hover:border-brand-green/60 shadow-[0_0_40px_rgba(118,253,15,0.1)] sm:scale-105 z-10"
                    : "bg-black border-neutral-800 hover:border-neutral-700"
            } ${isPromo ? "ring-2 ring-brand-green/20 ring-offset-2 sm:ring-offset-4 ring-offset-black" : ""}`}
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

            {badge && (
                <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 font-bold text-[10px] sm:text-[11px] rounded-full uppercase tracking-wider z-20 ${
                        isPromo
                            ? "bg-brand-green text-black shadow-[0_0_16px_rgba(118,253,15,0.4)]"
                            : "bg-neutral-800 text-neutral-200 border border-white/10"
                    }`}
                >
                    {isPromo && <Sparkles className="w-3 h-3" />}
                    {badge}
                </div>
            )}

            <div className="relative z-10 mb-4 sm:mb-8">
                <h3 className={`text-base sm:text-lg font-semibold mb-2 ${highlight ? "text-brand-green" : "text-white"}`}>
                    {name}
                </h3>
                <div className="flex flex-col gap-0.5">
                    {originalPrice && (
                        <span className="text-xs sm:text-sm text-neutral-600 line-through decoration-neutral-700 font-medium tabular-nums">
                            {originalPrice}
                        </span>
                    )}
                    {price && (
                        <div className="flex items-baseline gap-1">
                            <span className="text-3xl sm:text-4xl font-black text-white tracking-tight tabular-nums">{price}</span>
                            {price !== "Hubungi" && price !== "Contact" && (
                                <span className="text-neutral-500 text-xs sm:text-sm">/project</span>
                            )}
                        </div>
                    )}
                    {!price && (
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">Custom</span>
                        </div>
                    )}
                </div>
                <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {description}
                </p>
            </div>

            <ul className="relative z-10 space-y-2.5 sm:space-y-4 mb-5 sm:mb-8 flex-1">
                {features.map((feature, i) => (
                    <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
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
                {buttonLabel}
            </Button>
        </div>
    );
}
