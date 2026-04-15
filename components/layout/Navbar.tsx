"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-nav">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image src="/logo.png" alt="Rotor Things Logo" width={180} height={48} priority className="h-10 md:h-12 w-auto object-contain" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-[14px] font-semibold text-gray-300 hover:text-white hover:text-rotor-accent transition-colors">Home</Link>
          <Link href="/about" className="text-[14px] font-semibold text-gray-300 hover:text-white hover:text-rotor-accent transition-colors">About Us</Link>
          <Link href="/contact" className="text-[14px] font-semibold text-gray-300 hover:text-white hover:text-rotor-accent transition-colors">Contact</Link>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <Link href="/contact" className="px-6 py-2.5 rounded-full bg-white text-black font-bold text-[14px] hover:bg-gray-200 transition-colors flex items-center gap-2 group">
            Partner With Us <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full glass-card border-t border-white/5 flex flex-col p-6 gap-4 animate-fade-in-up">
          <Link href="/" className="text-[18px] font-semibold text-white mb-2" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link href="/about" className="text-[18px] font-semibold text-white mb-2" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
          <Link href="/contact" className="text-[18px] font-semibold text-white mb-4" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          <Link href="/contact" className="w-full text-center px-6 py-3 rounded-full bg-rotor-red text-white font-bold text-[16px] transition-colors shadow-lg hover:bg-rotor-accent" onClick={() => setIsMobileMenuOpen(false)}>
            Partner With Us
          </Link>
        </div>
      )}
    </nav>
  );
}
