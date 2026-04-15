import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rotor-red/20 rounded-full blur-[120px] pointer-events-none opacity-50 mix-blend-screen"></div>
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-rotor-accent/20 rounded-full blur-[100px] pointer-events-none opacity-40 mix-blend-screen"></div>
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 w-full flex flex-col items-center text-center animate-fade-in-up">
        
        <h1 className="text-[54px] md:text-[72px] lg:text-[84px] font-black text-white leading-[1.1] tracking-tight mb-8 max-w-[1000px]">
          India's Premier <span className="text-transparent bg-clip-text bg-gradient-to-r from-rotor-red to-rotor-accent">UAV Components</span> Distributor
        </h1>
        
        <p className="text-[18px] md:text-[22px] text-gray-400 font-medium max-w-[800px] mb-12 leading-relaxed">
          Uncompromising quality and strategic supply chain solutions. We provide industrial-grade drone hardware, precision avionics, and specialized aerospace components to India's leading startups, manufacturing facilities, and R&D laboratories.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
           <Link href="/contact" className="w-full sm:w-auto px-8 py-4 rounded-full bg-rotor-red hover:bg-rotor-accent text-white font-bold text-[16px] transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(230,57,70,0.4)]">
             Initiate Inquiry <ArrowRight size={18} />
           </Link>
           <Link href="/about" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-[16px] transition-all flex items-center justify-center gap-2">
             Corporate Overview
           </Link>
        </div>
      </div>
    </section>
  );
}
