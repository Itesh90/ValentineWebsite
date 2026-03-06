"use client";

import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function HospitalIntro() {
    return (
        <section className="py-16 md:py-24">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
                {/* Text Content */}
                <div className="space-y-6">
                    <motion.span variants={fadeUp} className="inline-block text-accent font-bold tracking-[0.2em] text-xs uppercase">
                        Since 2013
                    </motion.span>
                    <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-black text-primary font-display leading-tight">
                        Complete Medical Solutions <span className="text-accent">in One Place</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-primary/70 leading-relaxed text-lg">
                        Valentis Cancer Hospital in Meerut, Uttar Pradesh, has been a trusted name in cancer care since 2013. As the region&apos;s only dedicated cancer centre, it combines advanced technology with a team of specialists to deliver comprehensive, compassionate treatment.
                    </motion.p>
                    <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-4">
                        <Link href="/about" className="bg-primary text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-primary/90 transition-all shadow-md">
                            Learn More About Us
                        </Link>
                        <Link href="/book-appointment" className="border-2 border-primary/10 text-primary px-6 py-3 rounded-full font-bold text-sm hover:bg-primary/5 transition-all">
                            Book Appointment
                        </Link>
                    </motion.div>
                </div>

                {/* Contact Cards */}
                <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a href="tel:07599221100" className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-center gap-4 hover:shadow-lg transition-all group">
                        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-red-500 group-hover:text-white transition-colors">emergency</span>
                        </div>
                        <div>
                            <p className="text-xs text-red-400 font-bold uppercase tracking-wider">Emergency</p>
                            <p className="text-primary font-bold">075992 21100</p>
                        </div>
                    </a>
                    <a href="tel:18003136064" className="bg-accent/5 border border-accent/10 rounded-2xl p-6 flex items-center gap-4 hover:shadow-lg transition-all group">
                        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-accent group-hover:text-white transition-colors">phone</span>
                        </div>
                        <div>
                            <p className="text-xs text-accent font-bold uppercase tracking-wider">Toll Free</p>
                            <p className="text-primary font-bold">1800 313 6064</p>
                        </div>
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
}
