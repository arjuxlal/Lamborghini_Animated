
import React from "react";

export function SpecsGrid() {
    const mainSpecs = [
        { label: "Engine", value: "6.5L V12" },
        { label: "Max Power", value: "1015 CV" },
        { label: "Top Speed", value: "> 350 km/h" },
        { label: "0-100 km/h", value: "2.5s" },
        { label: "Transmission", value: "8-Speed Dual Clutch" },
        { label: "Weight", value: "1,772 kg" },
    ];

    return (
        <section className="py-32 px-8 bg-black relative overflow-hidden flex flex-col items-center">
            <div className="max-w-7xl w-full mx-auto flex flex-col items-center text-center">
                <div className="flex flex-col items-center text-center mb-16 md:mb-24 px-4">
                    <span className="text-lamborghini-gold tracking-[0.4em] uppercase text-[10px] md:text-xs mb-4">Technical Specifications</span>
                    <h2 className="text-4xl md:text-8xl font-heading font-black uppercase text-white leading-tight">Full Package</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 md:gap-y-16 gap-x-12 px-4 w-full">
                    {mainSpecs.map((spec, i) => (
                        <div key={i} className="group relative flex flex-col items-center text-center pb-8 border-b border-white/5 md:border-none">
                            <p className="text-white/40 text-[10px] md:text-xs tracking-widest uppercase mb-2">{spec.label}</p>
                            <p className="text-2xl md:text-4xl font-heading font-bold text-white group-hover:text-lamborghini-gold transition-colors">{spec.value}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative background text */}
            <div className="absolute bottom-0 right-0 opacity-[0.02] pointer-events-none select-none">
                <span className="text-[200px] leading-none font-heading font-black uppercase text-white">V12 HYBRID</span>
            </div>
        </section>
    );
}

export function Features() {
    return (
        <section className="py-32 px-8 border-y border-white/5 bg-black flex flex-col items-center">
            <div className="max-w-7xl w-full mx-auto flex flex-col items-center text-center">
                <div className="px-4 mb-24 flex flex-col items-center text-center w-full max-w-4xl mx-auto">
                    <span className="text-lamborghini-gold tracking-[0.4em] uppercase text-[10px] md:text-xs mb-4 block">The Experience</span>
                    <h2 className="text-4xl md:text-7xl font-heading font-black uppercase text-white mb-6 md:mb-8 leading-tight">Performance & Passion</h2>
                    <p className="text-white/60 text-sm md:text-xl font-body leading-relaxed mb-10 md:mb-12 max-w-2xl mx-auto text-center">
                        The Revuelto defines a new paradigm in terms of performance, sportiness and driving pleasure from its unprecedented new architecture; innovative design; maximum-efficiency aerodynamics; and a new carbon frame concept.
                    </p>
                    <div className="flex justify-center gap-8 md:gap-12 w-full">
                        <div className="flex flex-col items-center">
                            <span className="text-2xl md:text-3xl font-heading font-bold text-white">3</span>
                            <span className="text-[8px] md:text-[10px] tracking-widest uppercase text-white/40">Electric Motors</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-2xl md:text-3xl font-heading font-bold text-white">13</span>
                            <span className="text-[8px] md:text-[10px] tracking-widest uppercase text-white/40">Driving Modes</span>
                        </div>
                    </div>
                </div>
                <div className="relative w-full max-w-5xl aspect-video bg-carbon-gray overflow-hidden mx-auto shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent z-10" />
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                        <div className="w-20 h-20 border-2 border-lamborghini-gold flex items-center justify-center rounded-full group cursor-pointer hover:bg-lamborghini-gold transition-colors">
                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1 group-hover:border-l-black" />
                        </div>
                    </div>
                    <img
                        src="https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=2000"
                        alt="Lamborghini Action"
                        className="w-full h-full object-cover grayscale opacity-50 transition-transform duration-700 group-hover:scale-110"
                    />
                </div>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="py-32 px-8 border-t border-white/5 bg-black flex flex-col items-center">
            <div className="max-w-7xl w-full mx-auto flex flex-col items-center text-center">
                <div className="flex flex-col items-center mb-12">
                    <div className="w-12 h-[1px] bg-lamborghini-gold mb-8 opacity-50" />
                </div>

                <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-[10px] tracking-[0.3em] uppercase text-white/40 mb-12">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    <a href="#" className="hover:text-white transition-colors">Legal Notes</a>
                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>

                <p className="text-white/20 text-[10px] tracking-widest uppercase mb-4">
                    © 2026 AUTOMOBILI LAMBORGHINI S.P.A.
                </p>
                <p className="text-white/10 text-[8px] max-w-2xl text-center leading-relaxed mx-auto">
                    The fuels consumed and CO2 emissions emitted are measured in accordance with the regulatory methods...
                </p>
            </div>
        </footer>
    );
}
