"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingWAProps {
    whatsappNumbers?: string[];
    message?: string;
    tooltipText?: string;
    ariaLabel?: string;
    features?: {
        enableFloatingWA: boolean;
        waRotator: boolean;
    };
}

const defaults = {
    whatsappNumbers: ["6281234567890"],
    message: "Hello! I'm interested in your products.",
    tooltipText: "Chat with us!",
    ariaLabel: "Contact us on WhatsApp",
    features: {
        enableFloatingWA: true,
        waRotator: true,
    },
};

const FloatingWA = ({ whatsappNumbers, message, tooltipText, ariaLabel, features }: FloatingWAProps) => {
    const numbers = whatsappNumbers && whatsappNumbers.length > 0 ? whatsappNumbers : defaults.whatsappNumbers;
    const waMessage = message || defaults.message;
    const resolvedTooltip = tooltipText || defaults.tooltipText;
    const resolvedAriaLabel = ariaLabel || defaults.ariaLabel;
    const featureFlags = { ...defaults.features, ...features };

    const [selectedNumber, setSelectedNumber] = useState(numbers[0]);

    const numbersKey = numbers.join(",");

    useEffect(() => {
        if (featureFlags.waRotator && numbers.length > 1) {
            const randomIndex = Math.floor(Math.random() * numbers.length);
            const id = window.setTimeout(() => setSelectedNumber(numbers[randomIndex]), 0);
            return () => window.clearTimeout(id);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [featureFlags.waRotator, numbersKey]);

    if (!featureFlags.enableFloatingWA) {
        return null;
    }

    const whatsappUrl = buildWhatsAppUrl(selectedNumber, waMessage);

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.6 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 bg-brand-green text-black p-3.5 sm:p-4 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.65)] ring-1 ring-white/10 hover:bg-brand-green/95 transition-colors duration-150 group"
            aria-label={resolvedAriaLabel}
        >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.25} />
            <span className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0f1012] text-[#f4f4f5] border border-[#262930] px-3 py-1.5 rounded-lg text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {resolvedTooltip}
            </span>
        </motion.a>
    );
};

export default FloatingWA;
