"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

export function NavbarWork() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <Link href="/">
            <img
              src="/Logo.png"
              alt="Kreatifuns Logo"
              className="w-20 h-20 object-contain"
            />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-brand-coral transition-colors">Home</Link>
          <Link href="/#services" className="hover:text-brand-coral transition-colors">Services</Link>
          <Link href="/work" className={`${pathname?.startsWith('/work') ? 'text-brand-coral' : 'hover:text-brand-coral'} transition-colors`}>Our Work</Link>
          <Link href="/portfolio" className={`${pathname?.startsWith('/portfolio') ? 'text-brand-coral' : 'hover:text-brand-coral'} transition-colors`}>Portofolio</Link>
          <Link href="/about" className={`${pathname === '/about' ? 'text-brand-coral' : 'hover:text-brand-coral'} transition-colors`}>About</Link>
          <Link href="/#contact" className="hover:text-brand-coral transition-colors">Contact</Link>
        </div>

        <div className="hidden md:block">
          <button className="px-6 py-2.5 rounded-full bg-brand-navy text-white hover:bg-slate-800 transition-all font-medium text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            Mulai Konsultasi
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-brand-navy p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-2xl absolute w-full left-0">
          <Link href="/" className="text-slate-600 hover:text-brand-coral font-medium text-lg">Home</Link>
          <Link href="/#services" className="text-slate-600 hover:text-brand-coral font-medium text-lg">Services</Link>
          <Link href="/work" className={`${pathname?.startsWith('/work') ? 'text-brand-coral' : 'text-slate-600 hover:text-brand-coral'} font-medium text-lg`}>Our Work</Link>
          <Link href="/portfolio" className={`${pathname?.startsWith('/portfolio') ? 'text-brand-coral' : 'text-slate-600 hover:text-brand-coral'} font-medium text-lg`}>Portofolio</Link>
          <Link href="/about" className={`${pathname === '/about' ? 'text-brand-coral' : 'text-slate-600 hover:text-brand-coral'} font-medium text-lg`}>About</Link>
          <button className="px-6 py-3 rounded-full bg-brand-navy text-white mt-4 font-medium w-full shadow-lg">
            Mulai Konsultasi
          </button>
        </div>
      )}
    </nav>
  );
}
