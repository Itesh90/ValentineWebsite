import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-primary pt-20 pb-10 px-4 md:px-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-[0.02] rounded-full -mr-64 -mt-64 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto space-y-16">
                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
                    {/* Brand + Address */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
                            <img src="/Logo.png" alt="Valentis Logo" className="h-8 w-auto object-contain brightness-0 invert" />
                            <h3 className="text-white text-2xl font-black tracking-tighter">VALENTIS</h3>
                        </Link>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Valentis Cancer Hospital, Mawana Road, Meerut (U.P.), India
                        </p>
                        <div className="flex flex-col gap-2">
                            <a href="tel:07599221100" className="text-white/70 hover:text-accent text-sm flex items-center gap-2 transition-colors">
                                <span className="material-symbols-outlined text-lg">emergency</span>
                                Emergency: 075992 21100
                            </a>
                            <a href="tel:18003136064" className="text-white/70 hover:text-accent text-sm flex items-center gap-2 transition-colors">
                                <span className="material-symbols-outlined text-lg">phone</span>
                                Toll Free: 1800 313 6064
                            </a>
                        </div>
                        {/* Social Media */}
                        <div className="flex items-center gap-4 mt-2">
                            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent/30 transition-colors text-white/60 hover:text-white text-sm font-bold">f</a>
                            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent/30 transition-colors text-white/60 hover:text-white text-sm font-bold">in</a>
                            <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent/30 transition-colors text-white/60 hover:text-white text-sm font-bold">Li</a>
                            <a href="#" aria-label="X/Twitter" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent/30 transition-colors text-white/60 hover:text-white text-sm font-bold">X</a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold text-white mb-4 font-display">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/about">About Us</Link></li>
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/treatments/cyberknife-s7-sbrt">Cyberknife</Link></li>
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/patient-stories">Case Studies</Link></li>
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/treatments">Services</Link></li>
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/doctors">Find a Doctor</Link></li>
                        </ul>
                    </div>

                    {/* Hospital */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold text-white mb-4 font-display">Hospital</h4>
                        <ul className="space-y-3">
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/technology">Technology</Link></li>
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/book-appointment">Book Appointment</Link></li>
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/international">International Patients</Link></li>
                            <li><Link className="text-sm text-white/50 hover:text-accent transition-colors" href="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold text-white mb-4 font-display">Other</h4>
                        <ul className="space-y-3">
                            <li><a className="text-sm text-white/50 hover:text-accent transition-colors" href="#">Terms &amp; Conditions</a></li>
                            <li><a className="text-sm text-white/50 hover:text-accent transition-colors" href="#">Privacy Policy</a></li>
                            <li><a className="text-sm text-white/50 hover:text-accent transition-colors" href="#">Disclaimer</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
                    <p className="text-sm text-white/30">© 2013–2026 Valentis Cancer Hospital. All Rights Reserved.</p>
                    <p className="text-sm text-white/30">12 Years of Excellence in Cancer Care</p>
                </div>
            </div>
        </footer>
    );
}
