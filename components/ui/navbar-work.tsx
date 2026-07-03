"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/language-context";

export function NavbarWork() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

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
          <Link href="/" className="hover:text-brand-coral transition-colors">{t("nav.home")}</Link>
          <Link href="/#services" className="hover:text-brand-coral transition-colors">{t("nav.services")}</Link>
          <Link href="/work" className={`${pathname?.startsWith('/work') ? 'text-brand-coral' : 'hover:text-brand-coral'} transition-colors`}>{t("nav.ourWork")}</Link>
          <Link href="/portfolio" className={`${pathname?.startsWith('/portfolio') ? 'text-brand-coral' : 'hover:text-brand-coral'} transition-colors`}>{t("nav.portfolio")}</Link>
          <Link href="/about" className={`${pathname === '/about' ? 'text-brand-coral' : 'hover:text-brand-coral'} transition-colors`}>{t("nav.about")}</Link>
          <Link href="/contact" className={`${pathname === '/contact' ? 'text-brand-coral' : 'hover:text-brand-coral'} transition-colors`}>{t("nav.contact")}</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === "en" ? "id" : "en")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm text-xs font-semibold text-slate-600 hover:border-brand-coral hover:text-brand-coral transition-all"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className={lang === "en" ? "text-brand-coral" : ""}>EN</span>
            <span className="text-gray-300">|</span>
            <span className={lang === "id" ? "text-brand-coral" : ""}>ID</span>
          </button>

          <a href="https://wa.me/6281219944142" target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 rounded-full bg-brand-navy text-white hover:bg-slate-800 transition-all font-medium text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 inline-block">
            {t("nav.cta")}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-brand-navy p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-2xl absolute w-full left-0">
          <Link href="/" className="text-slate-600 hover:text-brand-coral font-medium text-lg">{t("nav.home")}</Link>
          <Link href="/#services" className="text-slate-600 hover:text-brand-coral font-medium text-lg">{t("nav.services")}</Link>
          <Link href="/work" className={`${pathname?.startsWith('/work') ? 'text-brand-coral' : 'text-slate-600 hover:text-brand-coral'} font-medium text-lg`}>{t("nav.ourWork")}</Link>
          <Link href="/portfolio" className={`${pathname?.startsWith('/portfolio') ? 'text-brand-coral' : 'text-slate-600 hover:text-brand-coral'} font-medium text-lg`}>{t("nav.portfolio")}</Link>
          <Link href="/about" className={`${pathname === '/about' ? 'text-brand-coral' : 'text-slate-600 hover:text-brand-coral'} font-medium text-lg`}>{t("nav.about")}</Link>
          <Link href="/contact" className={`${pathname === '/contact' ? 'text-brand-coral' : 'text-slate-600 hover:text-brand-coral'} font-medium text-lg`}>{t("nav.contact")}</Link>

          {/* Mobile Language Toggle */}
          <div className="flex items-center gap-2 pt-2">
            <Globe className="w-4 h-4 text-slate-500" />
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${lang === "en" ? "bg-brand-navy text-white" : "text-slate-500 hover:text-slate-900"}`}
            >
              English
            </button>
            <button
              onClick={() => setLang("id")}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${lang === "id" ? "bg-brand-navy text-white" : "text-slate-500 hover:text-slate-900"}`}
            >
              Indonesia
            </button>
          </div>

          <a href="https://wa.me/6281219944142" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-brand-navy text-white mt-2 font-medium w-full shadow-lg block text-center">
            {t("nav.cta")}
          </a>
        </div>
      )}
    </nav>
  );
}
