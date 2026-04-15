import { HOME_FEATURES } from "@/lib/constants";

export default function FeaturesGrid() {
  return (
    <section className="py-32 border-t border-white/5">
       <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col items-center text-center mb-20 max-w-[800px] mx-auto">
             <h2 className="text-[36px] md:text-[48px] font-black text-white tracking-tight mb-6">Strategic Procurement Advantage</h2>
             <p className="text-[18px] text-gray-400 leading-relaxed">
               Rotor Things is not merely a vendor; we are an integral extension of your procurement division. We meticulously source, vet, and distribute elite technical hardware to ensure your aerospace engineering remains unhindered by supply constraints.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {HOME_FEATURES.map((feature, idx) => (
                <div key={idx} className="glass-card p-8 rounded-3xl flex flex-col hover:-translate-y-2 transition-transform duration-300">
                   <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                      <feature.icon className={`text-${feature.colorTheme}-400`} size={28} />
                   </div>
                   <h3 className="text-[20px] font-bold text-white mb-3">{feature.title}</h3>
                   <p className="text-[15px] text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
             ))}
          </div>
       </div>
    </section>
  );
}
