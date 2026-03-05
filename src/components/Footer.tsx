import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-primary pt-20 pb-10 px-4 md:px-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-[0.02] rounded-full -mr-64 -mt-64 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto space-y-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-3xl text-accent font-bold">acute</span>
                            <h3 className="text-white text-2xl font-black tracking-tighter">VALENTIS</h3>
                        </div>
                        <p className="text-primary/60 text-sm leading-relaxed">Leading the charge in precision oncology and personalized cancer care across the globe.</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold text-white mb-6 font-display">Treatments</h4>
                        <ul className="space-y-4">
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/treatments">All Treatments</Link></li>
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/treatments/cyberknife-s7-sbrt">Precision Radiosurgery</Link></li>
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/treatments">Immunotherapy</Link></li>
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/treatments">Surgical Oncology</Link></li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold text-white mb-6 font-display">Hospital</h4>
                        <ul className="space-y-4">
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/about">About Valentis</Link></li>
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/technology">Technology Focus</Link></li>
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/doctors">Find a Doctor</Link></li>
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/patient-stories">Success Stories</Link></li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold text-white mb-6 font-display">Patient Portal</h4>
                        <ul className="space-y-4">
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/book-appointment">Book Online</Link></li>
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/international">International Patients</Link></li>
                            <li><Link className="text-sm text-primary/60 hover:text-accent transition-colors" href="/contact">Contact Us</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
                    <p className="text-sm text-primary/40">© 2024 Valentis Cancer Hospital. All Rights Reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-primary/40 hover:text-accent transition-colors"><span className="material-symbols-outlined text-xl">share</span></a>
                        <a href="#" className="text-primary/40 hover:text-accent transition-colors"><span className="material-symbols-outlined text-xl">mail</span></a>
                        <a href="#" className="text-primary/40 hover:text-accent transition-colors"><span className="material-symbols-outlined text-xl">phone</span></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
