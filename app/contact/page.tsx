"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-context";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="w-full min-h-screen bg-white">
      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="pt-16 pb-12 md:pt-24 md:pb-20 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 backdrop-blur-sm px-5 py-2 text-sm font-medium text-gray-600 mb-8 shadow-sm"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-500" />
          Kreatifuns Studio
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-[6rem] font-serif font-medium tracking-tight text-gray-900 mb-6 leading-[0.95]"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
        >
          {t("contact.hero.title1")}{" "}
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-indigo-500">
            {t("contact.hero.title2")}
          </span>
        </motion.h1>
      </section>

      {/* ── Contact Info ────────────────────────────────────────────────── */}
      <section className="px-6 pb-24 max-w-4xl mx-auto">
        <motion.div
          className="bg-[#FDFBF7] rounded-[2rem] p-8 md:p-16 shadow-sm border border-gray-100"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            
            {/* Left Column: Email Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">{t("contact.getInTouch")}</h2>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {t("contact.description1")}
                </p>
              </div>

              <div>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-6">
                  {t("contact.description2")}
                </p>
                <a
                  href="mailto:ask@kreatifuns.com"
                  className="inline-flex items-center gap-3 text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <Mail size={20} />
                  </div>
                  ask@kreatifuns.com
                </a>
              </div>
            </div>

            {/* Right Column: Fast Contact & Address */}
            <div className="space-y-10">
              
              {/* WhatsApp */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
                
                <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-4 relative z-10">{t("contact.quickerOption")}</h3>
                
                <a
                  href="https://wa.me/6281219944142"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 relative z-10 group/link"
                >
                  <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-md shadow-green-500/20 group-hover/link:bg-green-600 transition-colors">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-gray-900">+62 812 1994 4142</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      {t("contact.letsWork")} <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                    </p>
                  </div>
                </a>
              </div>

              {/* Address */}
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-4">{t("contact.hq")}</h3>
                <div className="flex gap-4 items-start text-gray-700">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">PT. Kreatifuns Digital</p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {t("contact.hqAddress")}<br />
                      {t("contact.hqGlobal")}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
