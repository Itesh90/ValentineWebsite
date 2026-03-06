"use client";

import { useState } from 'react';
import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function InlineBookingForm() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: '', phone: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <section className="py-12">
                <div className="bg-accent/5 border border-accent/10 rounded-2xl p-8 md:p-12 text-center">
                    <span className="material-symbols-outlined text-accent text-5xl mb-4">check_circle</span>
                    <h3 className="text-2xl font-black text-primary font-display mb-2">Thank You!</h3>
                    <p className="text-primary/60">Our team will contact you at <strong>{form.phone}</strong> shortly.</p>
                </div>
            </section>
        );
    }

    return (
        <section className="py-12">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                className="bg-primary rounded-2xl overflow-hidden shadow-xl"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Left: Messaging */}
                    <motion.div variants={fadeUp} className="p-8 md:p-12 flex flex-col justify-center text-white">
                        <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-4">Book Appointment</span>
                        <h2 className="text-2xl md:text-3xl font-black font-display mb-4">
                            Cancer is <span className="text-accent">curable</span> now
                        </h2>
                        <p className="text-white/60 leading-relaxed mb-6">
                            With India&apos;s first Cyberknife S7 Robotic Radiation Therapy. Get in touch with our specialist team today.
                        </p>
                        <div className="flex flex-col gap-2">
                            <a href="tel:07599221100" className="text-white/70 text-sm flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg text-accent">emergency</span>
                                Emergency: 075992 21100
                            </a>
                            <a href="tel:18003136064" className="text-white/70 text-sm flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg text-accent">phone</span>
                                Toll Free: 1800 313 6064
                            </a>
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.form
                        variants={fadeUp}
                        onSubmit={handleSubmit}
                        className="p-8 md:p-12 bg-white flex flex-col gap-4"
                    >
                        <div>
                            <label className="block text-sm font-bold text-primary mb-2">Your Name</label>
                            <input
                                required type="text" name="name" value={form.name} onChange={handleChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all focus:ring-2 focus:ring-accent/10"
                                placeholder="Enter your name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-primary mb-2">Phone Number</label>
                            <input
                                required type="tel" name="phone" value={form.phone} onChange={handleChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all focus:ring-2 focus:ring-accent/10"
                                placeholder="Enter your phone number"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-primary mb-2">How can we help?</label>
                            <textarea
                                name="message" value={form.message} onChange={handleChange} rows={3}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all focus:ring-2 focus:ring-accent/10 resize-none"
                                placeholder="Please provide details..."
                            />
                        </div>
                        <button type="submit" className="w-full bg-accent text-white py-3.5 rounded-xl font-bold hover:bg-accent/90 transition-all active:scale-[0.98] shadow-md mt-2">
                            Submit
                        </button>
                    </motion.form>
                </div>
            </motion.div>
        </section>
    );
}
