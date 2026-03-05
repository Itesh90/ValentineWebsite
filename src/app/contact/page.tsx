import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import BookingForm from "@/components/booking/BookingForm"; // Reusing the BookingForm component
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
    title: "Contact Us | Valentis Cancer Hospital",
    description: "Get in touch with Valentis for queries, appointments, or emergency medical assistance.",
};

export default function ContactPage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased min-h-screen flex flex-col">
            <Navigation />

            <main className="flex-1 w-full pt-32 pb-24 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="inline-block text-accent font-bold tracking-[0.2em] text-xs mb-4 uppercase">
                            Here to Help
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-primary leading-tight font-display mb-6">
                            Contact <span className="text-accent">Valentis</span>
                        </h1>
                        <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto">
                            Whether you need to book a consultation, request a second opinion, or seek emergency assistance, our team is available 24/7.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
                        {/* Left Column: Contact Cards */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-primary mb-6 font-display">Get in Touch</h2>

                            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex gap-4 items-start">
                                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary text-lg mb-1">Emergency Helpline</h3>
                                    <p className="text-slate-500 text-sm mb-2">Available 24/7 for immediate medical assistance.</p>
                                    <a href="tel:+919876543210" className="text-primary font-bold hover:text-accent transition-colors">+91 98765 43210</a>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex gap-4 items-start">
                                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary text-lg mb-1">General Queries</h3>
                                    <p className="text-slate-500 text-sm mb-2">For non-urgent questions and record submissions.</p>
                                    <a href="mailto:care@valentishospital.com" className="text-primary font-bold hover:text-accent transition-colors">care@valentishospital.com</a>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex gap-4 items-start">
                                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary text-lg mb-1">Hospital Location</h3>
                                    <p className="text-slate-500 text-sm mb-2">
                                        Valentis Cancer Hospital,<br />
                                        123 Wellness Boulevard, Medical District<br />
                                        New Delhi, India 1100XX
                                    </p>
                                    <a href="#" className="text-accent font-semibold text-sm hover:underline">Get Directions &rarr;</a>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex gap-4 items-start">
                                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-primary text-lg mb-1">Visiting Hours</h3>
                                    <p className="text-slate-500 text-sm">
                                        OPD: 9:00 AM - 6:00 PM (Mon-Sat)<br />
                                        IPD Visitors: 4:00 PM - 7:00 PM Daily
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Contact Form / Booking Re-use */}
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6 font-display">Send a Message</h2>
                            <p className="text-slate-500 mb-8">Need to schedule a visit? Use our secure booking form to instantly reserve a slot with our specialists.</p>
                            <BookingForm />
                        </div>
                    </div>

                    {/* Visual Map Placeholder */}
                    <div className="w-full aspect-21/9 bg-slate-200 rounded-3xl overflow-hidden relative shadow-inner border border-slate-100 flex items-center justify-center">
                        <div className="absolute inset-0 bg-primary/5"></div>
                        <div className="relative z-10 text-center">
                            <MapPin className="w-12 h-12 text-primary/30 mx-auto mb-2" />
                            <span className="text-primary/50 font-bold tracking-widest uppercase text-sm">Interactive Map Placeholder</span>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
