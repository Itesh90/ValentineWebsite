"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Calendar, User, Stethoscope, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function BookingForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        department: '',
        date: '',
        time: '',
    });

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(step + 1);
    };

    const handleBack = () => {
        setStep(step - 1);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Animation variants for smooth multi-step sliding
    const pageVariants = {
        initial: { opacity: 0, x: 20, filter: "blur(4px)" },
        in: { opacity: 1, x: 0, filter: "blur(0px)" },
        out: { opacity: 0, x: -20, filter: "blur(4px)" }
    };

    return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-primary/5 relative overflow-hidden">
            {/* Soft Ambient Glow inside card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>

            {/* Stepper Header */}
            {step < 4 && (
                <div className="flex items-center justify-between mb-12 relative z-10">
                    {[
                        { num: 1, label: 'Patient', icon: User },
                        { num: 2, label: 'Department', icon: Stethoscope },
                        { num: 3, label: 'Schedule', icon: Calendar }
                    ].map((s) => (
                        <div key={s.num} className="flex flex-col items-center flex-1">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${step >= s.num
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-slate-100 text-slate-400'
                                }`}>
                                <s.icon className="w-4 h-4" />
                            </div>
                            <span className={`text-xs font-semibold mt-3 uppercase tracking-wider ${step >= s.num ? 'text-primary' : 'text-slate-400'
                                }`}>{s.label}</span>
                        </div>
                    ))}
                    {/* Connecting Lines */}
                    <div className="absolute top-5 left-[15%] right-[15%] h-0.5 bg-slate-100 -z-10">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: "0%" }}
                            animate={{ width: step === 1 ? "0%" : step === 2 ? "50%" : "100%" }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                        />
                    </div>
                </div>
            )}

            <div className="relative z-10">
                <AnimatePresence mode="wait">
                    {/* STEP 1: Patient Information */}
                    {step === 1 && (
                        <motion.form
                            key="step1"
                            variants={pageVariants}
                            initial="initial" animate="in" exit="out"
                            transition={{ duration: 0.4 }}
                            onSubmit={handleNext}
                            className="space-y-6"
                        >
                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-black text-primary font-display mb-2">Patient Details</h3>
                                <p className="text-slate-500">Provide basic information so we can reach you.</p>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-primary mb-2">Full Name</label>
                                    <input required type="text" name="name" value={formData.name} onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all focus:ring-4 focus:ring-accent/10"
                                        placeholder="Enter patient's full name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-primary mb-2">Phone Number</label>
                                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all focus:ring-4 focus:ring-accent/10"
                                        placeholder="+91 (123) 456-7890" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-primary mb-2">Email Address <span className="text-slate-400 font-normal">(Optional)</span></label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all focus:ring-4 focus:ring-accent/10"
                                        placeholder="patient@example.com" />
                                </div>
                            </div>
                            <div className="pt-6">
                                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-2xl font-bold hover:bg-primary/90 transition-all active:scale-[0.98]">
                                    Continue <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.form>
                    )}

                    {/* STEP 2: Department Selection */}
                    {step === 2 && (
                        <motion.form
                            key="step2"
                            variants={pageVariants}
                            initial="initial" animate="in" exit="out"
                            transition={{ duration: 0.4 }}
                            onSubmit={handleNext}
                            className="space-y-6"
                        >
                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-black text-primary font-display mb-2">Required Specialty</h3>
                                <p className="text-slate-500">Select the department you wish to consult.</p>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-primary mb-2">Select Department / Treatment</label>
                                <select required name="department" value={formData.department} onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all appearance-none cursor-pointer">
                                    <option value="" disabled>Choose a specialization...</option>
                                    <option value="medical-oncology">Medical Oncology & Chemotherapy</option>
                                    <option value="surgical-oncology">Surgical Oncology</option>
                                    <option value="radiation-oncology">Radiation Oncology (Cyberknife)</option>
                                    <option value="hemato-oncology">Hemato Oncology & BMT</option>
                                    <option value="preventive">Preventive Oncology / Screening</option>
                                </select>
                            </div>
                            <div className="pt-6 flex gap-4">
                                <button type="button" onClick={handleBack} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">
                                    Back
                                </button>
                                <button type="submit" className="flex-2 flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-2xl font-bold hover:bg-primary/90 transition-all active:scale-[0.98]">
                                    Continue <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.form>
                    )}

                    {/* STEP 3: Date & Time */}
                    {step === 3 && (
                        <motion.form
                            key="step3"
                            variants={pageVariants}
                            initial="initial" animate="in" exit="out"
                            transition={{ duration: 0.4 }}
                            onSubmit={handleNext}
                            className="space-y-6"
                        >
                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-black text-primary font-display mb-2">Preferred Schedule</h3>
                                <p className="text-slate-500">When would you like to visit Valentis?</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-primary mb-2">Preferred Date</label>
                                    <input required type="date" name="date" value={formData.date} onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all focus:ring-4 focus:ring-accent/10" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-primary mb-2">Preferred Time</label>
                                    <select required name="time" value={formData.time} onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-700 outline-none focus:border-accent focus:bg-white transition-all appearance-none cursor-pointer">
                                        <option value="" disabled>Select time...</option>
                                        <option value="morning">Morning (9 AM - 12 PM)</option>
                                        <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                                        <option value="evening">Evening (4 PM - 7 PM)</option>
                                    </select>
                                </div>
                            </div>
                            <div className="pt-6 flex gap-4">
                                <button type="button" onClick={handleBack} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">
                                    Back
                                </button>
                                <button type="submit" className="flex-2 flex items-center justify-center gap-2 bg-accent text-primary py-4 rounded-2xl font-black hover:bg-accent/90 transition-all shadow-lg hover:shadow-accent/20 active:scale-[0.98]">
                                    Confirm Booking
                                </button>
                            </div>
                        </motion.form>
                    )}

                    {/* STEP 4: Success Message */}
                    {step === 4 && (
                        <motion.div
                            key="step4"
                            variants={pageVariants}
                            initial="initial" animate="in"
                            className="text-center py-12"
                        >
                            <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
                                <CheckCircle2 className="w-12 h-12 text-accent" />
                            </div>
                            <h3 className="text-3xl font-black text-primary font-display mb-4">Request Received!</h3>
                            <p className="text-slate-600 text-lg leading-relaxed max-w-md mx-auto mb-8">
                                Thank you, <span className="font-bold text-primary">{formData.name}</span>. Our patient care coordinator will contact you shortly at <span className="font-bold text-primary">{formData.phone}</span> to confirm your exact appointment slot.
                            </p>
                            <Link href="/" className="inline-block px-8 py-4 bg-slate-100 text-primary font-bold rounded-2xl hover:bg-slate-200 transition-colors">
                                Return to Homepage
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
