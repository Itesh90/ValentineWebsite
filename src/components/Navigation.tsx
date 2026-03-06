import Link from 'next/link';

export default function Navigation() {
    return (
        <nav className="glass-nav sticky top-0 z-50 px-4 md:px-10 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
                    <img src="/Logo.png" alt="Valentis Logo" className="h-10 w-auto object-contain" />
                    <h2 className="text-primary font-display text-2xl font-extrabold tracking-tight">VALENTIS</h2>
                </Link>
                <div className="hidden lg:flex items-center gap-6">
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/about">About Us</Link>

                    {/* Services Dropdown */}
                    <div className="relative group">
                        <button className="text-primary/80 group-hover:text-primary font-medium text-sm transition-colors flex items-center gap-1 py-2">
                            Services
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:rotate-180"><path d="m6 9 6 6 6-6" /></svg>
                        </button>

                        {/* Dropdown Menu */}
                        <div className="absolute top-full left-0 mt-0 w-56 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 pt-2 z-50">
                            <div className="bg-white rounded-2xl shadow-xl border border-primary/5 py-2 overflow-hidden flex flex-col">
                                <Link href="/treatments/medical-oncology" className="px-6 py-3 text-sm text-primary/80 hover:text-primary hover:bg-slate-50 transition-colors font-medium">Medical Oncology</Link>
                                <Link href="/treatments/surgical-oncology" className="px-6 py-3 text-sm text-primary/80 hover:text-primary hover:bg-slate-50 transition-colors font-medium">Surgical Oncology</Link>
                                <Link href="/treatments/radiation-oncology" className="px-6 py-3 text-sm text-primary/80 hover:text-primary hover:bg-slate-50 transition-colors font-medium">Radiation Oncology</Link>
                                <Link href="/treatments/pet-ct-scan" className="px-6 py-3 text-sm text-primary/80 hover:text-primary hover:bg-slate-50 transition-colors font-medium">PET CT Scan</Link>
                            </div>
                        </div>
                    </div>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/doctors">Our Doctors</Link>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/technology">Technology</Link>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/events">Events</Link>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/patient-stories">Patient Stories</Link>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/contact">Contact Us</Link>
                </div>
                <div className="flex items-center gap-3">
                    <button className="hidden sm:flex items-center gap-1 px-4 py-2 rounded-full border border-primary/20 text-xs font-bold uppercase tracking-wider hover:bg-primary/5 transition-colors">
                        <span>EN</span>
                        <span className="text-primary/30">|</span>
                        <span>HI</span>
                    </button>
                    <Link href="/book-appointment" className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-primary/90 transition-all shadow-md active:scale-95 text-center">
                        Book Appointment
                    </Link>
                </div>
            </div>
        </nav>
    );
}
