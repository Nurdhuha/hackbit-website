"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import { useLocale } from "@/context/LocaleContext";

export default function FAQ() {
    const { dict } = useLocale();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleItem = (idx: number) => {
        setOpenIndex((prev) => (prev === idx ? null : idx));
    };

    return (
        <section id="faq" className="relative z-10 py-20 sm:py-24 bg-transparent border-t border-[#1c1f24] scroll-mt-16 overflow-hidden">
            <Container>
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
                    <motion.div
                        initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 28 }}
                        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-4 min-w-0"
                    >
                        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#f4f4f5] mb-3 text-balance">
                            {dict.faq.headerTitle}
                        </h2>
                        <p className="text-[#b0b0ba] leading-[1.65] max-w-[36ch]">
                            {dict.faq.headerSubtitle}
                        </p>
                    </motion.div>

                    <div className="lg:col-span-8 min-w-0">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="h-px w-full bg-[#202226] origin-left"
                        />
                        {dict.faq.items.map((item, idx) => {
                            const isOpen = openIndex === idx;
                            return (
                                <motion.div
                                    key={item.question}
                                    initial={{ opacity: 0, y: 22 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-30px" }}
                                    transition={{ duration: 0.45, delay: idx * 0.055, ease: [0.22, 1, 0.36, 1] }}
                                    className="group relative"
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleItem(idx)}
                                        aria-expanded={isOpen}
                                        className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-sm"
                                    >
                                        <span
                                            className={`font-medium text-base sm:text-lg transition-colors duration-150 ${
                                                isOpen
                                                    ? "text-[#f4f4f5]"
                                                    : "text-[#e4e4e7] group-hover:text-brand-green"
                                            }`}
                                        >
                                            {item.question}
                                        </span>
                                        <ChevronDown
                                            className={`w-5 h-5 shrink-0 transition-transform duration-200 ease-out ${
                                                isOpen ? "rotate-180 text-brand-green" : "text-[#71717a] group-hover:text-[#f4f4f5]"
                                            }`}
                                        />
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <p className="pb-5 pr-8 text-sm sm:text-[15px] text-[#b0b0ba] leading-[1.7] max-w-[62ch]">
                                                    {item.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true, margin: "-30px" }}
                                        transition={{ duration: 0.65, delay: 0.08 + idx * 0.055, ease: [0.22, 1, 0.36, 1] }}
                                        className="h-px w-full bg-[#202226] origin-left"
                                    />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}
