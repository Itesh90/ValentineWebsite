import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function FlagshipShowcase() {
    return (
        <section className="bg-background-light py-24 px-4 md:px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Visual */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-accent/20 blur-3xl rounded-full opacity-50 transform scale-110"></div>
                        <div className="relative aspect-4/3 rounded-3xl bg-slate-200 overflow-hidden shadow-2xl border border-white/20 z-10">
                            <img
                                alt="Advanced medical robot"
                                className="w-full h-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDrI4pErdHI7CGRWq8RdrIRNQsI77sKBMmr_xDQBfVr0cpj3Ylto2WzGi8HobXrekhtqdu14HG9vTcBPy0owdSIcnk_igVIdM7QQ8Eg-Des44v87stghTzGfiXobN6CCET90iwUPIwYA77cfyMDKN6zIy7zyWEZG6lJOLSgbq5sU4XMlnIH4BhLSS9aP-uJTQstTMK0hH81Oa_EphLnVpiFIvmXDxgOYbCcYp7DxkEn5_EhVzzMeKrA-isFEovIQQvaoS25tV8_tJU"
                            />
                        </div>
                    </div>

                    {/* Right: Specs */}
                    <div className="flex flex-col gap-6 z-10">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 w-fit">
                            <span className="text-accent text-xs font-bold tracking-widest uppercase">Flagship Technology</span>
                        </div>
                        <h2 className="text-4xl font-extrabold text-primary leading-tight font-display">
                            Cyberknife® S7™ <br />Robotic Radiosurgery
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            The world’s only robotic radiosurgery system that offers sub-millimeter accuracy, tracking tumors in real-time. It represents the pinnacle of non-invasive precision in cancer care.
                        </p>

                        <div className="space-y-4 my-4">
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                                <span className="font-semibold text-primary">100% Non-Invasive</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                                <span className="font-semibold text-primary">Completed in 1 to 5 Sessions</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="w-6 h-6 text-accent shrink-0" />
                                <span className="font-semibold text-primary">Pinpoint Accuracy (sub-millimeter)</span>
                            </div>
                        </div>

                        <div className="pt-4">
                            <Link
                                href="/treatments/cyberknife-s7-sbrt"
                                className="inline-block px-8 py-3.5 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all text-center"
                            >
                                Explore Cyberknife Treatment
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
