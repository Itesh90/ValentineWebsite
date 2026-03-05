import Link from 'next/link';

export default function Navigation() {
    return (
        <nav className="glass-nav sticky top-0 z-50 px-4 md:px-10 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src="/Logo.png" alt="Valentis Logo" className="h-10 w-auto object-contain" />
                    <h2 className="text-primary font-display text-2xl font-extrabold tracking-tight">VALENTIS</h2>
                </div>
                <div className="hidden lg:flex items-center gap-8">
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/treatments">Treatments</Link>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/doctors">Our Doctors</Link>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/technology">Technology</Link>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/patient-stories">Patient Stories</Link>
                    <Link className="text-primary/80 hover:text-primary font-medium text-sm transition-colors" href="/international">International</Link>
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
