"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { CinematicFooter } from "@/components/ui/motion-footer";
import ClientStories from "@/components/ui/client-stories";
import { NavbarWork } from "@/components/ui/navbar-work";
import { useLanguage } from "@/components/language-context";

const btsImages = [
  "/Portofolio/1.png",
  "/Portofolio/Bhava3.jpg",
  "/Portofolio/Golf2.jpg",
  "/Portofolio/10.png",
  "/Portofolio/17.png",
  "/Portofolio/Bhava.png",
  "/Portofolio/Poster1.png",
  "/Portofolio/21.png",
  "/Portofolio/C.png",
  "/Portofolio/19.png",
  "/Portofolio/8.png",
  "/Portofolio/A.png",
];

const clients = [
  "Al Zein Katering",
  "Bhava",
  "Sathva",
  "Mix Fuse",
  "Genesis",
  "Bumi Charcoal",
  "Dusty Cafe",
  "Craftholic",
  "Nyegerin",
  "Event Jewerly",
  "Healink",
  "Webiti",
  "Finance Startup"
];

export default function AboutPage() {
  const containerRef = useRef(null);
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div className="min-h-screen bg-white" ref={containerRef}>
      <NavbarWork />
      {/* 1. HERO SECTION - WHO WE ARE */}
      <section className="relative pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-6 block">
            {t("about.hero.label")}
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-gray-900 leading-tight mb-8">
            {t("about.hero.title1")} <span className="italic text-gray-500">{t("about.hero.title2")}</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-600 leading-relaxed max-w-3xl">
            {t("about.hero.description")}
          </p>
        </motion.div>
      </section>

      {/* 2. OUR STORY */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3"
          >
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-gray-900 sticky top-32">
              {t("about.story.title")}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-2/3 flex flex-col gap-8 text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            <p>{t("about.story.p1")}</p>
            <p>{t("about.story.p2")}</p>
            <p>{t("about.story.p3")}</p>
            <p className="font-medium text-gray-900 text-2xl mt-4">
              {t("about.story.closing")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. CLIENT ROSTER MARQUEE */}
      <section className="py-24 overflow-hidden border-y border-gray-100">
        <div className="px-6 md:px-12 mb-12">
          <span className="text-sm font-bold tracking-widest text-gray-400 uppercase">
            {t("about.clients.label")}
          </span>
        </div>

        <div className="relative overflow-x-hidden">
          <div className="flex w-max animate-marquee-seamless">
            <div className="whitespace-nowrap flex items-center gap-12 md:gap-24 px-6">
              {clients.map((client, i) => (
                <span key={i} className="text-3xl md:text-5xl font-serif font-medium text-gray-300 hover:text-blue-600 transition-colors cursor-default">
                  {client}
                </span>
              ))}
            </div>
            <div className="whitespace-nowrap flex items-center gap-12 md:gap-24 px-6">
              {clients.map((client, i) => (
                <span key={i + "copy"} className="text-3xl md:text-5xl font-serif font-medium text-gray-300 hover:text-blue-600 transition-colors cursor-default">
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BEHIND THE SCENES MONTAGE */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-7xl font-serif font-medium text-gray-900 mb-6 uppercase tracking-tight">
            {t("about.bts.title")}
          </h2>
          <p className="text-xl text-gray-500">
            {t("about.bts.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 h-[120vh]">
          {/* Column 1 */}
          <motion.div style={{ y: y1 }} className="flex flex-col gap-6 md:gap-8">
            {btsImages.slice(0, 4).map((src, i) => (
              <div key={i} className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
                <Image src={src} alt="Behind the scenes" fill className="object-cover" />
              </div>
            ))}
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: y2 }} className="flex flex-col gap-6 md:gap-8 pt-12 md:pt-32">
            {btsImages.slice(4, 8).map((src, i) => (
              <div key={i} className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-xl">
                <Image src={src} alt="Behind the scenes" fill className="object-cover" />
              </div>
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: y3 }} className="flex flex-col gap-6 md:gap-8 pt-6 md:pt-16">
            {btsImages.slice(8, 12).map((src, i) => (
              <div key={i} className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
                <Image src={src} alt="Behind the scenes" fill className="object-cover" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <ClientStories />

      {/* 5. CALL TO ACTION */}
      <section className="py-32 px-6 md:px-12 bg-gray-900 text-white text-center rounded-t-[3rem]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto flex flex-col items-center gap-10"
        >
          <h2 className="text-4xl md:text-7xl font-serif font-medium leading-tight">
            {t("about.cta.title")}
          </h2>
          <Link
            href="/contact"
            className="group flex items-center justify-center gap-4 bg-white text-gray-900 px-8 py-5 rounded-full text-lg font-bold hover:bg-gray-100 transition-all hover:scale-105"
          >
            {t("about.cta.button")}
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
              <ArrowRight size={20} />
            </div>
          </Link>
        </motion.div>
      </section>

      <CinematicFooter />
    </div>
  );
}
