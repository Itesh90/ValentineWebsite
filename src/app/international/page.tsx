import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import { Plane, Building2, Contact, HeartPulse } from "lucide-react";
import BookingForm from "@/components/booking/BookingForm";

export const metadata = {
    title: "International Patients | Valentis Cancer Hospital",
    description: "Dedicated oncology care, visa assistance, and concierge services for global patients.",
};

export default function InternationalPatientsPage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased min-h-screen flex flex-col">
            <Navigation />

            <main className="flex-1 w-full pt-32 pb-24 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center mb-20">
                        <span className="inline-block text-accent font-bold tracking-[0.2em] text-xs mb-4 uppercase">
                            Global Care
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-primary leading-tight font-display mb-6">
                            Healing Across <span className="text-accent">Borders</span>
                        </h1>
                        <p className="text-slate-500 text-lg md:text-xl max-w-3xl mx-auto">
                            Valentis welcomes patients from around the world. We offer a dedicated international concierge desk to handle visas, travel, accommodation, and translation services so you can focus entirely on recovery.
                        </p>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
                        {[
                            { icon: Plane, title: "Travel & Visa Assistance", desc: "Medical visa invitation letters and flight coordination." },
                            { icon: Building2, title: "Accommodation", desc: "Partnered hotels and guest houses near the hospital." },
                            { icon: Contact, title: "Dedicated Concierge", desc: "A personal relationship manager assigned to your case." },
                            { icon: HeartPulse, title: "Language Translators", desc: "Medical interpreters available for 15+ major languages." }
                        ].map((service, i) => (
                            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center mb-4">
                                    <service.icon className="w-6 h-6 text-accent" />
                                </div>
                                <h3 className="text-lg font-bold text-primary mb-2 font-display">{service.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{service.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Split Layout for Booking */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-black text-primary font-display mb-4">
                                Start Your Medical Journey to India.
                            </h2>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                Share your medical reports with our tumor board for a free preliminary evaluation. Our international desk will contact you within 24 hours with a comprehensive treatment plan and cost estimate.
                            </p>
                            <div className="pt-4 space-y-4">
                                <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 border border-slate-100">
                                        <span className="font-bold text-accent">1</span>
                                    </div>
                                    <p className="text-primary font-medium">Submit your details and medical reports.</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 border border-slate-100">
                                        <span className="font-bold text-accent">2</span>
                                    </div>
                                    <p className="text-primary font-medium">Receive a free preliminary treatment plan.</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 border border-slate-100">
                                        <span className="font-bold text-accent">3</span>
                                    </div>
                                    <p className="text-primary font-medium">Coordinate visa, travel, and arrival.</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <BookingForm />
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
