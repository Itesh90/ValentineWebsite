import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import { Activity, Beaker, Heart, Shield } from "lucide-react";

export const metadata = {
    title: "About Us | Valentis Cancer Hospital",
    description: "Learn about our mission, vision, and legacy in fighting cancer with compassion and advanced technology.",
};

export default function AboutPage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased min-h-screen flex flex-col">
            <Navigation />

            <main className="flex-1 w-full pt-32 pb-24 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Hero */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div>
                            <span className="inline-block text-accent font-bold tracking-[0.2em] text-xs mb-4 uppercase">
                                Our Legacy
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black text-primary leading-tight font-display mb-6">
                                Compassion. <br /><span className="text-accent">Innovation.</span><br />Healing.
                            </h1>
                            <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                For over two decades, Valentis Cancer Hospital has been at the forefront of oncology care. We are driven by a singular mission: to provide world-class, affordable, and deeply compassionate cancer treatment to every patient who walks through our doors.
                            </p>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-accent/10 blur-3xl rounded-full"></div>
                            <div className="relative aspect-square rounded-3xl bg-slate-200 overflow-hidden shadow-2xl border border-slate-100">
                                {/* Placeholder for Hospital Façade or Team Photo */}
                                <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-[80px] text-primary/20">local_hospital</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Core Values */}
                    <div className="bg-white rounded-3xl p-8 md:p-16 shadow-sm border border-slate-100 mb-24">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-black text-primary font-display mb-4">Our Core Values</h2>
                            <p className="text-slate-500">The pillars that support everything we do.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { icon: Heart, title: "Compassion First", desc: "Treating the person, not just the disease." },
                                { icon: Activity, title: "Clinical Excellence", desc: "Upholding the highest global medical standards." },
                                { icon: Beaker, title: "Constant Innovation", desc: "Investing in next-generation robotic and AI tech." },
                                { icon: Shield, title: "Transparency", desc: "Honest communication about options and outcomes." }
                            ].map((value, i) => (
                                <div key={i} className="text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors">
                                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <value.icon className="w-8 h-8 text-accent" />
                                    </div>
                                    <h3 className="font-bold text-primary text-xl mb-3">{value.title}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{value.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
