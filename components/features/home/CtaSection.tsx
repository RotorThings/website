import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-rotor-red/10"></div>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center text-center">
         <h2 className="text-[40px] md:text-[56px] font-black text-white tracking-tight mb-8">Secure Your Supply Chain Today</h2>
         <Link href="/contact" className="px-10 py-5 rounded-full bg-white text-black font-black text-[18px] hover:bg-gray-200 transition-all flex items-center gap-3 hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
           Contact B2B Sales <ArrowRight size={20} />
         </Link>
      </div>
    </section>
  );
}
