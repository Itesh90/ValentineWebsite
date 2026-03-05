"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: "Does the treatment hurt?",
        answer: "No, the treatment is completely painless. You will lie on a treatment table while the robotic arm moves around you without touching you. Most patients listen to music or relax during the session."
    },
    {
        question: "Are there side effects?",
        answer: "Because of its extreme precision, Cyberknife has fewer side effects than conventional radiation. Some patients may experience mild fatigue, which typically resolves within a few days."
    },
    {
        question: "Is Cyberknife covered by insurance?",
        answer: "Yes, Cyberknife treatment is covered by most major insurance providers and Medicare for various tumor types. Our administrative team will help verify your coverage."
    }
];

export default function TreatmentFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="max-w-3xl mx-auto py-24 px-4 md:px-8">
            <h2 className="text-4xl font-bold text-center text-primary mb-12 font-display">Common Questions</h2>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="border border-primary/5 rounded-2xl overflow-hidden bg-white transition-all">
                        <button
                            onClick={() => toggleFaq(index)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left group hover:bg-primary/5 transition-colors"
                        >
                            <span className="font-bold text-lg text-primary">{faq.question}</span>
                            <ChevronDown
                                className={`w-5 h-5 text-primary/40 group-hover:text-primary transition-all duration-300 ${openIndex === index ? "rotate-180 text-primary" : ""
                                    }`}
                            />
                        </button>
                        <div
                            className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                }`}
                        >
                            <div className="overflow-hidden">
                                <div className="px-6 pb-5 text-primary/60 leading-relaxed border-t border-primary/5 pt-4">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
