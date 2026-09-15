"use client";

import React, { createContext, useContext } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Locale, StudioDictionary, getDictionary } from "@/dictionaries";

interface LocaleContextType {
    locale: Locale;
    dict: StudioDictionary;
    switchLocale: (targetLocale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({
    locale,
    children,
}: {
    locale: Locale;
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const dict = getDictionary(locale);

    const switchLocale = (targetLocale: Locale) => {
        if (targetLocale === locale) return;

        // Set cookie for 1 year
        document.cookie = `NEXT_LOCALE=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;

        // Determine destination route
        if (targetLocale === "en") {
            router.push("/en");
        } else {
            router.push("/");
        }
    };

    return (
        <LocaleContext.Provider value={{ locale, dict, switchLocale }}>
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale(): LocaleContextType {
    const context = useContext(LocaleContext);
    if (!context) {
        throw new Error("useLocale must be used within a LocaleProvider");
    }
    return context;
}
