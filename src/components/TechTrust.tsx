"use client";

import Link from 'next/link';
import { motion, Variants } from 'framer-motion';

const defaultFade: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
}

export default function TechTrust() {
    return (
        <section className="my-20 bg-primary rounded-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative min-h-[400px] lg:min-h-full bg-slate-800">
                    <img
                        alt="Cyberknife Diagram"
                        className="w-full h-full object-cover mix-blend-overlay opacity-60"
                        data-alt="Technical schematic of a high precision medical laser system"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi4n2x6JiIw2WUWaw2dtSxG55KqhrpsgQS-v09ECbNbmnmUqlH5xWfPNNbGzy6efTGmAilEiH0aF4r8iGVH0LcDRgHzVUERvJwnCxFQCb0GicTlzZJb8lLKm6iCMJdCVu49Cj4l-lAbJGPtzHgSntlcb6HHYNDDsmFc7qKd8InvVufxKsVuUeobxCXFiR2LpkRoEYWw5qd-Io0i2OdBVyzZ8tZMwGYlmvPyvgCEDW1OSwfvw0Za83sz5GUybwc0S6HhUf1KzLOANA9"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4/5 h-4/5 border-2 border-dashed border-white/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
                        <div className="absolute w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
                        <div className="relative text-center p-8">
                            <span className="material-symbols-outlined text-white text-8xl opacity-20 absolute -top-10 left-1/2 -translate-x-1/2">biotech</span>
                            <h4 className="text-white text-3xl font-black mb-2">Cyberknife S7</h4>
                            <p className="text-white/60 text-sm uppercase tracking-widest font-bold">Synchrony® Real-time Tracking</p>
                        </div>
                    </div>
                </div>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="p-10 md:p-16 flex flex-col justify-center gap-8 text-white"
                >
                    <motion.div variants={defaultFade}>
                        <h2 className="text-3xl md:text-4xl font-display font-black mb-4">Known for Successfully Treating Difficult Cancers</h2>
                        <p className="text-white/70 leading-relaxed">
                            We combine next-generation testing, advanced imaging, cutting-edge equipment, and research-driven care to give patients the best chance at recovery.
                        </p>
                    </motion.div>
                    <ul className="space-y-6">
                        {[
                            { title: "Next-Gen Sequencing", desc: "We identify the most effective medicine for each patient early (Targeted Therapy)." },
                            { title: "Advanced PET Imaging", desc: "Specialized markers for precise cancer extent mapping." },
                            { title: "Cutting-Edge Radiation", desc: "CyberKnife S7 to treat difficult cancers—even in elderly patients." },
                            { title: "Research-Driven Care", desc: "Doctors actively engaged in research, bringing the latest findings to patients." },
                        ].map((item, i) => (
                            <motion.li variants={defaultFade} key={i} className="flex items-start gap-4">
                                <div className="bg-accent rounded-full p-1 mt-1">
                                    <span className="material-symbols-outlined text-white text-lg">check</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">{item.title}</h4>
                                    <p className="text-white/60 text-sm">{item.desc}</p>
                                </div>
                            </motion.li>
                        ))}
                    </ul>
                    <motion.div variants={defaultFade} className="mt-4 flex flex-wrap gap-4">
                        <Link href="/book-appointment" className="bg-accent text-white font-bold py-4 px-8 rounded-full hover:bg-accent/90 transition-all w-fit">
                            Book a Consultation
                        </Link>
                        <Link href="/technology" className="border-2 border-white/20 text-white font-bold py-4 px-8 rounded-full hover:bg-white/10 transition-all w-fit">
                            Tour Our Tech
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
