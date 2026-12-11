"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import Container from "@/components/ui/Container";
import { useLocale } from "@/context/LocaleContext";

export default function FAQ() {
    const { dict, locale } = useLocale();
    const [isExpanded, setIsExpanded] = useState(false);
    const initialFAQCount = 4;
    const hasMore = dict.faq.items.length > initialFAQCount;
    const visibleFaqs = isExpanded ? dict.faq.items : dict.faq.items.slice(0, initialFAQCount);

    return (
        <section id="faq" className="py-24 bg-black scroll-mt-16">
            <Container>
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <h2 className="text-3xl font-bold text-white mb-4">{dict.faq.headerTitle}</h2>
                        <p className="text-neutral-400">
                            {dict.faq.headerSubtitle}
                        </p>
                    </div>

                    <div className="lg:col-span-8 flex flex-col gap-4">
                        <div className="relative">
                            <div className="space-y-4">
                                <AnimatePresence initial={false}>
                                    {visibleFaqs.map((item, idx) => (
                                        <motion.div
                                            key={item.question}
                                            layout
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            transition={{
                                                duration: 0.25,
                                                delay: idx >= initialFAQCount ? (idx - initialFAQCount) * 0.05 : 0,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className="group p-6 rounded-2xl bg-neutral-900 border border-neutral-800 transition-colors duration-200 hover:border-brand-green/35"
                                        >
                                            <div className="flex justify-between items-start gap-4">
                                                <h3 className="font-medium text-white text-lg group-hover:text-brand-green/95 transition-colors">
                                                    {item.question}
                                                </h3>
                                            </div>
                                            <p className="mt-4 text-neutral-400 leading-relaxed">
                                                {item.answer}
                                            </p>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            {/* Softer Masking Gradient for Collapsed State */}
                            <AnimatePresence>
                                {!isExpanded && hasMore && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute bottom-0 left-0 right-0 h-28 bg-linear-to-t from-black via-black/75 to-transparent pointer-events-none z-10"
                                    />
                                )}
                            </AnimatePresence>
                        </div>

                        {hasMore && (
                            <div className="relative z-20 flex justify-center mt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    aria-expanded={isExpanded}
                                    className="flex items-center justify-center w-12 h-12 rounded-full border border-neutral-800 bg-black text-white hover:bg-neutral-900 hover:border-brand-green/50 active:scale-95 transition-all duration-150 group shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
                                    aria-label={
                                        locale === "en"
                                            ? isExpanded
                                                ? "Show Less"
                                                : "Show All FAQs"
                                            : isExpanded
                                                ? "Tampilkan Lebih Sedikit"
                                                : "Tampilkan Semua FAQ"
                                    }
                                >
                                    {isExpanded ? (
                                        <ChevronUp className="w-6 h-6 text-brand-green group-hover:-translate-y-0.5 transition-transform" />
                                    ) : (
                                        <ChevronDown className="w-6 h-6 text-brand-green group-hover:translate-y-0.5 transition-transform" />
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </Container>
        </section>
    );
}
