import { Activity, ScanLine, Zap } from 'lucide-react';

export default function DiagnosticArsenal() {
    return (
        <section className="bg-slate-50 border-y border-slate-200 py-24 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-display">
                        Comprehensive Diagnostic Suite
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                        Early detection and accurate staging are the cornerstones of successful cancer treatment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group border border-slate-100">
                        <div className="aspect-video bg-slate-100 rounded-2xl mb-6 relative overflow-hidden group-hover:shadow-inner transition-shadow">
                            <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                                {/* Optional Placeholder if no distinct images are provided, styling indicates high-tech imaging */}
                                <ScanLine className="w-16 h-16 text-primary/20" />
                            </div>
                        </div>
                        <div className="flex items-center mb-3">
                            <ScanLine className="w-6 h-6 text-accent mr-3 shrink-0" />
                            <h3 className="text-xl font-bold text-primary font-display">PET-CT Imaging</h3>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Advanced molecular imaging for cancer staging. Combining positron emission tomography and computed tomography to identify molecular activity in tissues for early cancer detection.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group border border-slate-100">
                        <div className="aspect-video bg-slate-100 rounded-2xl mb-6 relative overflow-hidden group-hover:shadow-inner transition-shadow">
                            <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                                <Zap className="w-16 h-16 text-primary/20" />
                            </div>
                        </div>
                        <div className="flex items-center mb-3">
                            <Zap className="w-6 h-6 text-accent mr-3 shrink-0" />
                            <h3 className="text-xl font-bold text-primary font-display">TrueBeam STx Linac</h3>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Image-guided radiotherapy for diverse cancers. High-precision radiotherapy system designed to deliver powerful radiation doses with extreme speed and pinpoint accuracy.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group border border-slate-100">
                        <div className="aspect-video bg-slate-100 rounded-2xl mb-6 relative overflow-hidden group-hover:shadow-inner transition-shadow">
                            <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                                <Activity className="w-16 h-16 text-primary/20" />
                            </div>
                        </div>
                        <div className="flex items-center mb-3">
                            <Activity className="w-6 h-6 text-accent mr-3 shrink-0" />
                            <h3 className="text-xl font-bold text-primary font-display">3D Mammography</h3>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            Early detection with superior clarity. Advanced digital breast tomosynthesis providing a three-dimensional view of the breast for clearer, more accurate results.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
