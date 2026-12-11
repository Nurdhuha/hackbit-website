"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
    className?: string;
    variant?: "navbar" | "drawer";
}

export default function LanguageSwitcher({
    className = "",
    variant = "navbar",
}: LanguageSwitcherProps) {
    const { locale, switchLocale } = useLocale();

    if (variant === "drawer") {
        return (
            <div className={`flex items-center justify-between px-4 py-3 bg-neutral-900/60 rounded-xl border border-neutral-800 ${className}`}>
                <div className="flex items-center gap-2 text-sm text-neutral-300">
                    <Globe className="w-4 h-4 text-brand-green" />
                    <span>Language / Bahasa</span>
                </div>
                <div className="inline-flex rounded-lg p-1 bg-black/80 border border-white/10">
                    {(["id", "en"] as const).map((code) => {
                        const active = locale === code;
                        return (
                            <button
                                key={code}
                                type="button"
                                onClick={() => switchLocale(code)}
                                className={`relative min-h-[44px] min-w-[44px] px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                                    active ? "text-black" : "text-neutral-400 hover:text-white"
                                }`}
                                aria-label={code === "id" ? "Ganti ke Bahasa Indonesia" : "Switch to English"}
                                aria-pressed={active}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="locale-pill-drawer"
                                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                        className="absolute inset-0 rounded-md bg-brand-green shadow-[0_0_10px_rgba(57,255,20,0.5)]"
                                    />
                                )}
                                <span className="relative z-10 uppercase">{code}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    }

    return (
        <div
            role="group"
            aria-label="Language switcher"
            className={`inline-flex items-center gap-0.5 rounded-full p-1 bg-neutral-900/80 border border-white/10 backdrop-blur-md shadow-sm ${className}`}
        >
            {(["id", "en"] as const).map((code) => {
                const active = locale === code;
                return (
                    <button
                        key={code}
                        type="button"
                        onClick={() => switchLocale(code)}
                        className={`relative min-h-[44px] sm:min-h-[32px] min-w-[44px] sm:min-w-[36px] px-2.5 py-1 text-xs font-bold rounded-full cursor-pointer transition-colors duration-150 ${
                            active ? "text-black" : "text-neutral-400 hover:text-white"
                        }`}
                        aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
                        aria-pressed={active}
                    >
                        {active && (
                            <motion.span
                                layoutId="locale-pill-nav"
                                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                className="absolute inset-0 rounded-full bg-brand-green shadow-[0_0_10px_rgba(57,255,20,0.5)]"
                            />
                        )}
                        <span className="relative z-10 uppercase">{code}</span>
                    </button>
                );
            })}
        </div>
    );
}
