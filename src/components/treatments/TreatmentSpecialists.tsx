import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function TreatmentSpecialists() {
    return (
        <section className="bg-background-light py-24 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-primary mb-4 font-display">Specialists for this Treatment</h2>
                    <div className="w-20 h-1.5 bg-accent mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Doctor Card 1 */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-primary/5 flex flex-col md:flex-row items-center gap-6 hover:shadow-lg transition-shadow group">
                        <div className="w-32 h-32 rounded-full overflow-hidden bg-slate-200 border-4 border-white shadow-sm shrink-0">
                            <img
                                src="https://i.pravatar.cc/250?img=11"
                                alt="Dr. Amit Jain"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-2xl font-bold text-primary font-display">Dr. Amit Jain</h3>
                            <p className="text-accent font-semibold mb-2">Director, Radiation Oncology</p>
                            <p className="text-primary/60 text-sm mb-4">M.D, D.N.B (Tata Memorial Hospital, Mumbai). Specialized in SBRT and Cyberknife operations.</p>
                            <Link href="/doctors/dr-amit-jain" className="inline-flex items-center text-primary font-bold text-sm hover:text-accent transition-colors group-hover:underline">
                                View Profile <ChevronRight className="w-4 h-4 ml-1" />
                            </Link>
                        </div>
                    </div>

                    {/* Doctor Card 2 */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-primary/5 flex flex-col md:flex-row items-center gap-6 hover:shadow-lg transition-shadow group">
                        <div className="w-32 h-32 rounded-full overflow-hidden bg-slate-200 border-4 border-white shadow-sm shrink-0">
                            <img
                                src="https://i.pravatar.cc/250?img=32"
                                alt="Dr. Maheep Singh Gaur"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-2xl font-bold text-primary font-display">Dr. Maheep Singh Gaur</h3>
                            <p className="text-accent font-semibold mb-2">Director, Stereotactic Radiosurgery</p>
                            <p className="text-primary/60 text-sm mb-4">Pioneer in non-invasive tumor tracking and precision radiosurgery.</p>
                            <a href="#" className="inline-flex items-center text-primary font-bold text-sm hover:text-accent transition-colors group-hover:underline">
                                View Profile <ChevronRight className="w-4 h-4 ml-1" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
