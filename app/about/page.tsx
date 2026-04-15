import { History, Rocket } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col w-full overflow-hidden pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center max-w-[800px] mb-24">
           <h1 className="text-[48px] md:text-[64px] font-black text-white leading-tight mb-6">Pioneering Aerial Procurement</h1>
           <p className="text-[18px] md:text-[20px] text-gray-400 font-medium leading-relaxed">
             Rotor Things was established with a singular directive: to permanently resolve the hardware supply chain bottlenecks plaguing drone development across India. We are not competitors in drone manufacturing; we are the dedicated logistical backbone of the Indian UAV ecosystem.
           </p>
        </div>

        {/* Mission / History Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full mb-32">
           <div className="glass-card p-10 md:p-16 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-rotor-red/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-rotor-accent/30 transition-colors duration-500"></div>
              <Rocket size={40} className="text-rotor-accent mb-8" />
              <h2 className="text-[32px] font-black text-white mb-6">Corporate Mission</h2>
              <p className="text-[16px] text-gray-400 leading-relaxed">
                The future of logistics, infrastructure mapping, and sovereign defense relies entirely on autonomous aerial fleets. Rotor Things exists to supply the critical, high-end commercial hardware layer that makes those fleets a reality. We ensure engineering teams have the pristine components required to innovate, accelerating India's global aerospace presence.
              </p>
           </div>

           <div className="glass-card p-10 md:p-16 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] -translate-y-1/2 -translate-x-1/2 group-hover:bg-purple-400/30 transition-colors duration-500"></div>
              <History size={40} className="text-purple-400 mb-8" />
              <h2 className="text-[32px] font-black text-white mb-6">Our Evolution</h2>
              <p className="text-[16px] text-gray-400 leading-relaxed mb-4">
                 Our roots trace back to recognizing a critical vulnerability in the domestic UAV market: the inability for localized startups and R&D wings to source vetted, premium avionics and frames without crippling lead times.
              </p>
              <p className="text-[16px] text-gray-400 leading-relaxed mb-4">
                 Operating from our base in Chennai, we architected an aggressive procurement network. By bypassing fragmented vendors, we amassed vast fulfillment reserves, transforming into the primary hardware anchor for hundreds of stealth R&D operations.
              </p>
              <p className="text-[16px] text-gray-400 leading-relaxed">
                 Today, we structure long-term supply contracts with enterprise mega-corps and agile aviation startups alike, actively fueling the manufacturing boom across the Indian subcontinent.
              </p>
           </div>
        </div>

      </div>
    </div>
  );
}
