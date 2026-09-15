"use client";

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
                    <button
                        type="button"
                        onClick={() => switchLocale("id")}
                        className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                            locale === "id"
                                ? "bg-brand-green text-black shadow-[0_0_10px_rgba(57,255,20,0.5)]"
                                : "text-neutral-400 hover:text-white"
                        }`}
                        aria-label="Ganti ke Bahasa Indonesia"
                    >
                        ID
                    </button>
                    <button
                        type="button"
                        onClick={() => switchLocale("en")}
                        className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                            locale === "en"
                                ? "bg-brand-green text-black shadow-[0_0_10px_rgba(57,255,20,0.5)]"
                                : "text-neutral-400 hover:text-white"
                        }`}
                        aria-label="Switch to English"
                    >
                        EN
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`inline-flex items-center gap-1 rounded-full p-1 bg-neutral-900/80 border border-white/10 backdrop-blur-md shadow-sm ${className}`}
        >
            <button
                type="button"
                onClick={() => switchLocale("id")}
                className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                    locale === "id"
                        ? "bg-brand-green text-black shadow-[0_0_10px_rgba(57,255,20,0.5)]"
                        : "text-neutral-400 hover:text-white"
                }`}
                aria-label="Bahasa Indonesia"
            >
                ID
            </button>
            <button
                type="button"
                onClick={() => switchLocale("en")}
                className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                    locale === "en"
                        ? "bg-brand-green text-black shadow-[0_0_10px_rgba(57,255,20,0.5)]"
                        : "text-neutral-400 hover:text-white"
                }`}
                aria-label="English"
            >
                EN
            </button>
        </div>
    );
}
