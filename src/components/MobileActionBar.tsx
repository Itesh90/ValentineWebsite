export default function MobileActionBar() {
    return (
        <>
            {/* Mobile Action Bar (Hidden on Desktop) */}
            <div className="fixed bottom-0 left-0 right-0 z-60 md:hidden bg-white/95 backdrop-blur-md border-t border-primary/10 p-4 shadow-2xl">
                <div className="flex gap-4">
                    <a className="flex-1 bg-red-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-red-200" href="tel:102">
                        <span className="material-symbols-outlined">emergency</span>
                        Emergency
                    </a>
                    <a className="flex-1 bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-200" href="https://wa.me/9100000000">
                        <span className="material-symbols-outlined">forum</span>
                        WhatsApp
                    </a>
                </div>
            </div>
            {/* Padding for mobile action bar */}
            <div className="h-24 md:hidden"></div>
        </>
    );
}
