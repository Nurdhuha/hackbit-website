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
        <section id="faq" className="py-24 bg-black">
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
                                {visibleFaqs.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="group p-6 rounded-2xl bg-neutral-900 border border-neutral-800 transition-all hover:border-neutral-700"
                                    >
                                        <div className="flex justify-between items-start gap-4">
                                            <h3 className="font-medium text-white text-lg">{item.question}</h3>
                                        </div>
                                        <p className="mt-4 text-neutral-400 leading-relaxed">
                                            {item.answer}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Masking Gradient for Collapsed State */}
                            <AnimatePresence>
                                {!isExpanded && hasMore && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-black via-black/80 to-transparent pointer-events-none z-10"
                                    />
                                )}
                            </AnimatePresence>
                        </div>

                        {hasMore && (
                            <div className="relative z-20 flex justify-center mt-4">
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="flex items-center justify-center w-12 h-12 rounded-full border border-neutral-800 bg-black text-white hover:bg-neutral-900 hover:border-neutral-700 transition-all group shadow-2xl"
                                    aria-label={
                                        locale === "en"
                                            ? isExpanded ? "Show Less" : "Show All FAQs"
                                            : isExpanded ? "Tampilkan Lebih Sedikit" : "Tampilkan Semua FAQ"
                                    }
                                >
                                    {isExpanded ? (
                                        <ChevronUp className="w-6 h-6 text-brand-green group-hover:-translate-y-1 transition-transform" />
                                    ) : (
                                        <ChevronDown className="w-6 h-6 text-brand-green group-hover:translate-y-1 transition-transform" />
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
