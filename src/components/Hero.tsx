"use client";

import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Hero() {
    return (
        <section className="py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                    visible: { transition: { staggerChildren: 0.15 } }
                }}
                className="flex flex-col gap-6"
            >
                <motion.div variants={fadeUpVariant} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 w-fit">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                    <span className="text-accent text-xs font-bold uppercase tracking-widest">12 Years of Excellence in Cancer Care</span>
                </motion.div>

                <motion.h1 variants={fadeUpVariant} className="font-display text-4xl md:text-6xl font-black leading-[1.1] tracking-tight text-primary">
                    Cancer is <span className="text-accent">curable</span> now
                </motion.h1>

                <motion.p variants={fadeUpVariant} className="text-lg text-primary/70 leading-relaxed max-w-xl">
                    With India's first Cyberknife S7 Robotic Radiation Therapy system. We combine global expertise with robotic precision to treat difficult and incurable cancers.
                </motion.p>

                <motion.div variants={fadeUpVariant} className="flex flex-wrap gap-4 mt-4">
                    <Link href="/book-appointment" className="bg-primary text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-primary/90 hover:gap-3 transition-all shadow-md">
                        Book Appointment
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </Link>
                    <Link href="/patient-stories" className="bg-white border-2 border-primary/10 text-primary px-8 py-4 rounded-full font-bold hover:bg-primary/5 transition-all">
                        Our Case Studies
                    </Link>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="relative"
            >
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl"></div>
                <div className="w-full aspect-4/3 bg-primary/5 rounded-xl overflow-hidden shadow-2xl border border-white relative">
                    <img
                        alt="Cyberknife S7 System"
                        className="w-full h-full object-cover grayscale-[0.2] contrast-125"
                        data-alt="Modern medical robotic surgery system in clean room"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8r0_flcaIXhsIJIvEJ9zC8uWl2PKWKcJ8IgW4ohQomJPdG3ZEqRQsWVs-53Y5nw-fziy7Zk_ZIbCB2oTcx_A3EkONx641_khk3hyPnY5P2r7UqoZgoPvzkjUr-3QFlhtxjr8yU0iOM4YidLLyE1Zs_59FdwDAcrI_ZXq0Sjy4usXSakxY2W6Dgw13UJWkJuZdAI82oUBa2_eQ62AusVELFX2epMs_YKLaDEzSfZe75M0KHTMG9UnyWNGR3hpi_3WUreZm_wcDpqC9"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-primary/40 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                        <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-80">India's First</p>
                        <h3 className="text-xl font-bold">Cyberknife S7 System</h3>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
