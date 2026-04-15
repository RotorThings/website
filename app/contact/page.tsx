"use client";

import { MapPin, Phone, Mail, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [showPopup, setShowPopup] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    
    // Collect data
    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get("First_Name"),
      lastName: formData.get("Last_Name"),
      email: formData.get("Email"),
      company: formData.get("Company"),
      type: formData.get("Inquiry_Type"),
      reqs: formData.get("Requirements"),
    };

    try {
      // Send secure backend request instead of opening mail client
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setShowPopup(true);
        (e.target as HTMLFormElement).reset(); // clear form
        setTimeout(() => {
          setShowPopup(false);
        }, 5000);
      } else {
        alert("Server failed to process the request. Please try again.");
      }
    } catch (error) {
      alert("Network error. Please try again later.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen overflow-hidden pt-32 pb-24 relative">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-rotor-red/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-rotor-accent/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-[800px] mx-auto mb-20">
           <h1 className="text-[48px] md:text-[64px] font-black text-white leading-tight mb-6">Contact Sales</h1>
           <p className="text-[18px] md:text-[20px] text-gray-400 font-medium leading-relaxed">
             Need industrial-grade drone components or specialized UAV parts for your manufacturing line? Reach out to our B2B component specialists.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full">
           
           {/* Left Info Column */}
           <div className="flex flex-col gap-12">
              <div className="glass-card p-10 rounded-3xl w-full">
                 <h2 className="text-[28px] font-bold text-white mb-8">Corporate Headquarters</h2>
                 
                 <div className="flex flex-col gap-8">
                    <div className="flex items-start gap-4">
                       <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                          <MapPin size={24} className="text-rotor-accent" />
                       </div>
                       <div className="flex flex-col pt-1">
                          <span className="text-[18px] font-bold text-white mb-1">ROTOR THINGS</span>
                          <span className="text-[15px] text-gray-400 leading-relaxed">Medavakkam<br/>Chennai 600 100</span>
                       </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                          <Phone size={24} className="text-green-400" />
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[15px] text-gray-400">Direct Contact</span>
                          <span className="text-[18px] font-bold text-white">+91 95008 99407</span>
                       </div>
                    </div>

                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                          <Mail size={24} className="text-purple-400" />
                       </div>
                       <div className="flex flex-col gap-1 mt-1">
                          <span className="text-[15px] text-gray-400">Orders & Inquiries</span>
                          <span className="text-[16px] font-bold text-white mb-1">orders@rotorthings.com</span>
                          <span className="text-[15px] text-gray-400">Technical Support</span>
                          <span className="text-[16px] font-bold text-white">support@rotorthings.com</span>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Real-time Interactive Map */}
              <div className="w-full h-[300px] rounded-3xl overflow-hidden glass-card relative isolate border border-white/10 shadow-lg">
                 <iframe 
                    src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Medavakkam,%20Chennai,%20Tamil%20Nadu%20600100&t=&z=14&ie=UTF8&iwloc=B&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(1.1)" }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Medavakkam HQ Map"
                 ></iframe>
              </div>
           </div>

           {/* Right Form Column */}
           <div className="glass-card p-10 md:p-12 rounded-3xl w-full relative">
              <h2 className="text-[28px] font-bold text-white mb-8">Send a Component Inquiry</h2>
              
              {showPopup && (
                 <div className="absolute top-8 right-8 bg-green-500/20 border border-green-500/50 rounded-xl p-4 flex items-center gap-3 animate-fade-in-up shadow-[0_0_20px_rgba(34,197,94,0.3)] z-50">
                    <CheckCircle2 className="text-green-400" size={24} />
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-[14px]">Message Sent Successfully</span>
                      <span className="text-gray-300 text-[12px]">Our engineering team will reply shortly.</span>
                    </div>
                 </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <div className="flex flex-col gap-2">
                       <label className="text-[14px] font-semibold text-gray-300">First Name <span className="text-red-500">*</span></label>
                       <input type="text" name="First_Name" placeholder="John" required className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-rotor-accent focus:bg-white/5 transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-[14px] font-semibold text-gray-300">Last Name <span className="text-red-500">*</span></label>
                       <input type="text" name="Last_Name" placeholder="Doe" required className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-rotor-accent focus:bg-white/5 transition-colors" />
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <div className="flex flex-col gap-2">
                       <label className="text-[14px] font-semibold text-gray-300">Email <span className="text-red-500">*</span></label>
                       <input type="email" name="Email" placeholder="john@company.com" required className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-rotor-accent focus:bg-white/5 transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-[14px] font-semibold text-gray-300">Company</label>
                       <input type="text" name="Company" placeholder="Organization Name (Optional)" className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-rotor-accent focus:bg-white/5 transition-colors" />
                    </div>
                 </div>

                 <div className="flex flex-col gap-2">
                    <label className="text-[14px] font-semibold text-gray-300">Inquiry Type</label>
                    <select name="Inquiry_Type" className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-rotor-accent focus:bg-white/5 transition-colors appearance-none cursor-pointer">
                       <option value="Bulk Component Order" className="bg-black text-white">Bulk Component Order</option>
                       <option value="R&D Custom Sourcing" className="bg-black text-white">R&D Custom Sourcing</option>
                       <option value="Manufacturing Supply Contract" className="bg-black text-white">Manufacturing Supply Contract</option>
                       <option value="Technical Support" className="bg-black text-white">Technical Support</option>
                    </select>
                 </div>

                 <div className="flex flex-col gap-2">
                    <label className="text-[14px] font-semibold text-gray-300">Component Requirements</label>
                    <textarea rows={5} name="Requirements" placeholder="Tell us about the parts or assemblies your team needs... (Optional)" className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-rotor-accent focus:bg-white/5 transition-colors resize-none"></textarea>
                 </div>

                 <button disabled={isSending} type="submit" className="w-full py-5 rounded-xl bg-gradient-to-r from-rotor-red to-rotor-accent text-white font-black text-[16px] hover:opacity-90 transition-opacity flex items-center justify-center gap-3 mt-4 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed">
                    {isSending ? (
                      <>Processing <Loader2 size={18} className="animate-spin" /></>
                    ) : (
                      <>Send Inquiry <Send size={18} /></>
                    )}
                 </button>
              </form>
           </div>
           
        </div>
      </div>
    </div>
  );
}
