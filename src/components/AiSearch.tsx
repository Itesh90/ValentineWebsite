export default function AiSearch() {
    return (
        <section className="relative z-20 -mt-8 md:-mt-12 mb-20 max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(26,54,93,0.15)] p-2 border border-primary/5">
                <div className="flex items-center h-16 px-4 gap-4">
                    <div className="text-accent">
                        <span className="material-symbols-outlined text-3xl">psychology</span>
                    </div>
                    <input
                        className="flex-1 border-none focus:ring-0 text-primary placeholder:text-primary/40 text-base font-medium outline-none h-full"
                        placeholder="Ask Valentis AI: How does Cyberknife treatment work?"
                        type="text"
                    />
                    <button className="bg-accent text-white h-12 px-6 rounded-xl font-bold hover:bg-accent/90 transition-all flex items-center gap-2">
                        <span className="material-symbols-outlined text-xl">search</span>
                        <span className="hidden sm:inline">Ask AI</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
