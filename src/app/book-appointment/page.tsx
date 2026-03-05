import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import BookingForm from "@/components/booking/BookingForm";

export const metadata = {
    title: "Book an Appointment | Valentis Cancer Hospital",
    description: "Schedule your consultation with our world-class oncology specialists.",
};

export default function BookAppointmentPage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased min-h-screen flex flex-col">
            <Navigation />

            <main className="flex-1 w-full pt-32 pb-24 px-4 md:px-8 bg-slate-50 relative overflow-hidden">
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -z-10 transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10 transform -translate-x-1/2 translate-y-1/3"></div>

                <div className="max-w-4xl mx-auto text-center justify-center mb-12">
                    <span className="inline-block text-accent font-bold tracking-[0.2em] text-xs mb-4 uppercase">
                        Schedule a Visit
                    </span>
                    <h1 className="text-4xl md:text-5xl font-black text-primary leading-tight font-display mb-4">
                        Take the First Step Towards <span className="text-accent relative inline-block">
                            Healing
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent/30" viewBox="0 0 100 20" preserveAspectRatio="none">
                                <path d="M0,10 C30,20 70,0 100,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                            </svg>
                        </span>
                    </h1>
                    <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                        Fill out the form below and our patient coordination team will get back to you immediately to confirm your appointment.
                    </p>
                </div>

                <BookingForm />

            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
