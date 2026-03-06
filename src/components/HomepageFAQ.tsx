"use client";

import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const faqs = [
    {
        question: "What makes Valentis Cancer Hospital the top choice for cancer treatment in Meerut?",
        answer: "Valentis is the region's only dedicated cancer centre, equipped with India's first Cyberknife S7 system, next-gen sequencing for targeted therapy, and a multidisciplinary team of globally trained oncologists. Our 12 years of excellence in treating difficult and incurable cancers sets us apart."
    },
    {
        question: "How does Valentis Cancer Hospital approach brain tumor treatment?",
        answer: "We use the Cyberknife S7 robotic radiosurgery system which delivers sub-millimeter precision radiation to brain tumors without any incisions, anesthesia, or rigid head frames. Most treatments are completed in 1-5 sessions."
    },
    {
        question: "Is Cyberknife therapy better than traditional surgery?",
        answer: "For many cases, Cyberknife offers significant advantages: it's 100% non-invasive, requires no anesthesia, has minimal side effects, and can treat tumors that are surgically inaccessible. However, the best approach depends on each patient's specific condition."
    },
    {
        question: "Is Cyberknife therapy painful?",
        answer: "No. Cyberknife treatment is completely painless. Patients lie comfortably on the treatment table while the robotic system precisely delivers radiation. There are no incisions, needles, or anesthesia required."
    },
    {
        question: "How long does Cyberknife treatment take?",
        answer: "Each Cyberknife session typically lasts 30-90 minutes, and most treatment plans are completed in just 1-5 sessions over the course of a week, compared to weeks of daily sessions with conventional radiation."
    },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-primary/5 rounded-2xl overflow-hidden bg-white">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-primary/[0.02] transition-colors"
            >
                <span className="font-bold text-primary text-sm md:text-base">{question}</span>
                <span className={`material-symbols-outlined text-accent transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}>
                    expand_more
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="px-6 pb-5 text-primary/60 text-sm leading-relaxed">{answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function HomepageFAQ() {
    return (
        <section className="py-16 md:py-24">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                className="max-w-3xl mx-auto"
            >
                <motion.div variants={fadeUp} className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-black text-primary font-display mb-4">
                        Here to Answer Your <span className="text-accent">Queries</span>
                    </h2>
                    <div className="w-20 h-1.5 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <motion.div variants={fadeUp} className="space-y-3">
                    {faqs.map((faq, i) => (
                        <FAQItem key={i} question={faq.question} answer={faq.answer} />
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
}
