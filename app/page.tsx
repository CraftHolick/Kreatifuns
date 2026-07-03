"use client"

import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useAnimationFrame } from "framer-motion"
import {
  Camera,
  PenTool,
  Smartphone,
  Video,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Play,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Globe
} from "lucide-react"
import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { services, projects, isVideoUrl } from "@/data/projects";
import { WorkCard } from "@/components/ui/work-card";
import { VideoPlayer } from "@/components/ui/video-player";
import { HeroBackground } from "@/components/ui/hero-background"
import ClientStories from "@/components/ui/client-stories"
import { CinematicFooter } from "@/components/ui/motion-footer";
import { useLanguage } from "@/components/language-context";

// Mock Data for Software Gallery
const softwareGallery = [
  { id: 1, name: "Adobe Premiere", img: "/Software/PR.png" },
  { id: 2, name: "Photoshop", img: "/Software/PS.png" },
  { id: 3, name: "Illustrator", img: "/Software/AI.png" },
  { id: 4, name: "CapCut", img: "/Software/CC.png" },
  { id: 5, name: "After Effects", img: "/Software/AE.png" },
  { id: 6, name: "Blender", img: "/Software/Blender.png" },
  { id: 7, name: "Figma", img: "/Software/Figma.png" },
]

function CarouselItem({ item, index, progress, itemsCount }: { item: any, index: number, progress: any, itemsCount: number }) {
  const offset = useTransform(progress, (p: number) => {
    let o = ((index - p) % itemsCount + itemsCount) % itemsCount
    if (o > itemsCount / 2) {
      o -= itemsCount
    }
    return o
  })

  const absOffset = useTransform(offset, Math.abs)

  const x = useTransform(offset, (o: number) => o * 220)
  const scale = useTransform(absOffset, (a: number) => Math.max(1.05 - a * 0.15, 0.4))
  const rotateY = useTransform(offset, (o: number) => o * 8)
  const z = useTransform(absOffset, (a: number) => a * -50)
  const opacity = useTransform(absOffset, (a: number) => Math.max(1 - a * 0.15, 0))
  const zIndex = useTransform(absOffset, (a: number) => 100 - Math.round(a * 10))
  const filter = useTransform(absOffset, (a: number) => `blur(${Math.max(0, a - 1) * 1.5}px)`)

  return (
    <motion.div
      className="absolute left-1/2 top-[140px]"
      style={{
        marginLeft: "-110px",
        x,
        y: 0,
        z,
        scale,
        rotateY,
        opacity,
        zIndex,
        filter,
      }}
    >
      <Image
        src={item.img}
        alt={item.name}
        width={220}
        height={220}
        className="
          object-contain
          drop-shadow-[0_30px_50px_rgba(0,0,0,0.18)]
        "
      />

      <div
        className="
          absolute
          top-[90%]
          left-0
          right-0
          scale-y-[-1]
          opacity-20
          blur-[2px]
        "
      >
        <Image
          src={item.img}
          alt=""
          width={220}
          height={220}
          className="object-contain"
        />
      </div>
    </motion.div>
  )
}

const orbitSteps = [
  {
    step: "01",
    title: "Discovery",
    gradient: "linear-gradient(135deg,#F97316,#EC4899)",
  },
  {
    step: "02",
    title: "Strategy",
    gradient: "linear-gradient(135deg,#EC4899,#A855F7)",
  },
  {
    step: "03",
    title: "Creation",
    gradient: "linear-gradient(135deg,#A855F7,#6366F1)",
  },
  {
    step: "04",
    title: "Delivery",
    gradient: "linear-gradient(135deg,#6366F1,#14B8A6)",
  },
]

const PortfolioCard = ({ item, index, containerRef, router }: any) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({
    target: cardRef,
    container: containerRef,
    axis: "x",
    offset: ["start end", "end start"],
  });

  // 0 = card is on the far right of viewport
  // 0.5 = card is in the center
  // 1 = card is on the far left
  const rotateY = useTransform(scrollXProgress, [0, 0.5, 1], [35, 0, -35]);
  const translateZ = useTransform(scrollXProgress, [0, 0.5, 1], [-200, 0, -200]);
  const scale = useTransform(scrollXProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const opacity = useTransform(scrollXProgress, [0, 0.2, 0.5, 0.8, 1], [0.3, 1, 1, 1, 0.3]);
  const zIndex = useTransform(scrollXProgress, [0, 0.5, 1], [0, 20, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateY,
        translateZ,
        scale,
        zIndex,
        opacity,
        transformStyle: "preserve-3d",
      }}
      className="
        shrink-0 snap-center relative
        w-[160px] h-[240px]
        sm:w-[180px] sm:h-[280px]
        md:w-[220px] md:h-[320px]
        lg:w-[260px] lg:h-[380px]
        -ml-2 md:-ml-4 first:ml-0
      "
    >
      <motion.div
        whileHover={{ scale: 1.05, y: -12 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        onClick={() => router.push(`/services/${item.slug}`)}
        className="
          group relative w-full h-full
          rounded-[32px] overflow-hidden bg-white
          border border-white/15
          shadow-[0_20px_50px_rgba(15,23,42,.12),0_8px_20px_rgba(15,23,42,.08)]
          hover:shadow-[0_30px_80px_rgba(15,23,42,.18)]
          cursor-pointer
        "
      >
        {item.type === "video" || isVideoUrl(item.media) ? (
          <VideoPlayer
            url={item.media}
            isBackground={true}
            className="w-full h-full transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <Image
            src={item.media}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,.45) 100%)' }} />

        <div className="absolute bottom-6 left-6 right-6 flex flex-col items-start text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-semibold tracking-wider uppercase mb-3">
            {item.category}
          </span>
          <div className="flex items-center justify-between w-full">
            <h3 className="text-xl font-bold leading-tight">{item.title}</h3>
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function LandingPage() {
  const router = useRouter();
  const { lang, setLang, t } = useLanguage();
  const marqueeItems = [
    ...softwareGallery,
    ...softwareGallery,
  ]
  const progress = useMotionValue(0)

  useAnimationFrame((t, delta) => {
    progress.set(progress.get() + delta * 0.0005)
  })
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionTarget, setTransitionTarget] = useState("")
  const portfolioScrollRef = useRef<HTMLDivElement>(null)

  const scrollPortfolioLeft = () => {
    if (portfolioScrollRef.current) {
      portfolioScrollRef.current.scrollBy({ left: -350, behavior: 'smooth' })
    }
  }

  const scrollPortfolioRight = () => {
    if (portfolioScrollRef.current) {
      portfolioScrollRef.current.scrollBy({ left: 350, behavior: 'smooth' })
    }
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string, label: string) => {
    e.preventDefault();
    if (isMenuOpen) setIsMenuOpen(false);

    // Set target label for the animation text
    setTransitionTarget(label);
    setIsTransitioning(true);

    // Wait for the blur/fade in to complete
    setTimeout(() => {
      // Perform the actual scroll instantly while screen is fully covered
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'auto' });
      }

      // Start the unblur/fade out phase to reveal the new section
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 600);
  };

  const portfolioDisplay = [
    {
      media: "/Portofolio/4.png",
      type: "image",
      title: "Social Media Management",
      category: "Social Media",
      slug: "social-media-management",
    },
    {
      media: "/Portofolio/Poster1.png",
      type: "image",
      title: "Branding & Visual Identity",
      category: "Branding",
      slug: "brand-visual-identity",
    },
    {
      media: "/Portofolio/Golf2.jpg",
      type: "image",
      title: "Photography",
      category: "Photography",
      slug: "photography",
    },
    {
      media: "https://youtube.com/shorts/6fnzWfg9v2Q?feature=share",
      type: "video",
      title: "Video Production",
      category: "Video",
      slug: "video-production",
    },
    {
      media: "/Portofolio/6.png",
      type: "image",
      title: "Website & UI/UX",
      category: "Web Design",
      slug: "website-uiux",
    },
  ]

  const testimonials = [
    { name: "Sarah Jenkins", role: "CEO at TechStart", text: "Kreatifuns completely transformed our online presence. The quality of their work is simply unmatched.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop" },
    { name: "Michael Chen", role: "Founder, Bloom", text: "Their strategic approach to our social media led to a 300% increase in engagement within months.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop" },
    { name: "Emma Woods", role: "Marketing Director", text: "A premium agency that delivers premium results. Highly recommend them for any branding needs.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&auto=format&fit=crop" }
  ]
  const positions = [
    // row 1 (3)
    { x: 415, y: 0 },
    { x: 525, y: 0 },
    { x: 635, y: 0 },

    // row 2 (7)
    { x: 195, y: 110 },
    { x: 305, y: 110 },
    { x: 415, y: 110 },
    { x: 525, y: 110 },
    { x: 635, y: 110 },
    { x: 745, y: 110 },
    { x: 855, y: 110 },

    // row 3 center (9)
    { x: 85, y: 220 },
    { x: 195, y: 220 },
    { x: 305, y: 220 },
    { x: 415, y: 220 },
    { x: 525, y: 220 },
    { x: 635, y: 220 },
    { x: 745, y: 220 },
    { x: 855, y: 220 },
    { x: 965, y: 220 },

    // row 4 (7)
    { x: 195, y: 330 },
    { x: 305, y: 330 },
    { x: 415, y: 330 },
    { x: 525, y: 330 },
    { x: 635, y: 330 },
    { x: 745, y: 330 },
    { x: 855, y: 330 },

    // row 5 (3)
    { x: 415, y: 440 },
    { x: 525, y: 440 },
    { x: 635, y: 440 },
  ]
  const renderCard = (item: any, i: number) => {
    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: i * 0.03,
        }}
        onClick={() => router.push('/portfolio/details')}
        className="
      group
      relative

      w-[80px]
      h-[80px]
      md:w-[110px]
      md:h-[110px]

      rounded-[24px]
      overflow-hidden

      cursor-pointer

      border
      border-white/40

      bg-white/10
      backdrop-blur-md

      shadow-[0_20px_50px_rgba(0,0,0,.18)]
      hover:shadow-[0_30px_80px_rgba(0,0,0,.28)]

      before:absolute
before:inset-0
before:rounded-[24px]
before:bg-white/10
before:backdrop-blur-sm

      hover:scale-110
      hover:-translate-y-2
      hover:z-30

      transition-all
      duration-500
      "
      >
        {item.type === "video" || isVideoUrl(item.media) ? (
          <VideoPlayer
            key={item.media}
            url={item.media}
            isBackground={true}
            className="w-full h-full transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <Image
            src={item.media}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        {/* white glow border */}
        <div
          className="
        absolute
        inset-0
        rounded-[24px]

        shadow-[inset_0_0_0_1px_rgba(255,255,255,.20)]

        group-hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,.50),0_0_25px_rgba(255,255,255,.25)]

        transition-all
        duration-500
        "
        />

        {/* dark overlay */}
        <div
          className="
        absolute
        inset-0
        bg-black/35
        group-hover:bg-black/55
        transition-all
        duration-500
        "
        />

        {/* content */}
        <div
          className="
        absolute
        inset-0

        flex
        flex-col
        items-center
        justify-center

        text-center

        opacity-0
        group-hover:opacity-100

        transition-all
        duration-500

        px-3
        z-10
        "
        >
          <span
            className="
          text-white/70
          text-[10px]
          uppercase
          tracking-[2px]
          mb-2
          "
          >
            {item.category}
          </span>

          <h3
            className="
          text-white
          text-sm
          font-semibold
          "
          >
            {item.title}
          </h3>
        </div>
      </motion.div>
    )
  }
  return (
    <div className="min-h-screen bg-white text-brand-navy selection:bg-brand-coral/20 font-sans">

      {/* 1. Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer">
            <img
              src="/Logo.png" // atau logo.svg
              alt="Kreatifuns Logo"
              className="w-20 h-20 object-contain"
            />
          </div>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-600">
            <a href="#home" onClick={(e) => handleNavClick(e, 'home', t('nav.home'))} className="hover:text-brand-coral transition-colors">{t('nav.home')}</a>
            <a href="#services" onClick={(e) => handleNavClick(e, 'services', t('nav.services'))} className="hover:text-brand-coral transition-colors">{t('nav.services')}</a>
            <Link href="/work" className="hover:text-brand-coral transition-colors">{t('nav.ourWork')}</Link>
            <Link href="/portfolio" className="hover:text-brand-coral transition-colors">{t('nav.portfolio')}</Link>
            <Link href="/about" className="hover:text-brand-coral transition-colors">{t('nav.about')}</Link>
            <Link href="/contact" className="hover:text-brand-coral transition-colors">{t('nav.contact')}</Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm text-xs font-semibold text-slate-600 hover:border-brand-coral hover:text-brand-coral transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className={lang === 'en' ? 'text-brand-coral' : ''}>EN</span>
              <span className="text-gray-300">|</span>
              <span className={lang === 'id' ? 'text-brand-coral' : ''}>ID</span>
            </button>
            <a href="https://wa.me/6281219944142" target="_blank" rel="noopener noreferrer" className="hidden md:block px-8 py-3.5 rounded-full bg-brand-navy text-white text-sm font-semibold hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-navy/20 transition-all duration-300">
              {t('nav.cta')}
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
            <a href="#home" onClick={(e) => handleNavClick(e, 'home', t('nav.home'))} className="text-slate-600 hover:text-brand-coral font-medium text-lg">{t('nav.home')}</a>
            <a href="#services" onClick={(e) => handleNavClick(e, 'services', t('nav.services'))} className="text-slate-600 hover:text-brand-coral font-medium text-lg">{t('nav.services')}</a>
            <Link href="/work" className="text-slate-600 hover:text-brand-coral font-medium text-lg">{t('nav.ourWork')}</Link>
            <Link href="/portfolio" className="text-slate-600 hover:text-brand-coral font-medium text-lg">{t('nav.portfolio')}</Link>
            <Link href="/about" className="text-slate-600 hover:text-brand-coral font-medium text-lg">{t('nav.about')}</Link>
            <Link href="/contact" className="text-slate-600 hover:text-brand-coral font-medium text-lg">{t('nav.contact')}</Link>
            <div className="flex items-center gap-2 pt-2">
              <Globe className="w-4 h-4 text-slate-500" />
              <button onClick={() => setLang('en')} className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${lang === 'en' ? 'bg-brand-navy text-white' : 'text-slate-500 hover:text-slate-900'}`}>English</button>
              <button onClick={() => setLang('id')} className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${lang === 'id' ? 'bg-brand-navy text-white' : 'text-slate-500 hover:text-slate-900'}`}>Indonesia</button>
            </div>
            <a href="https://wa.me/6281219944142" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full bg-brand-navy text-white mt-2 font-medium w-full shadow-lg text-center block">
              {t('nav.cta')}
            </a>
          </div>
        )}
      </nav>

      {/* 2. Hero Section */}
      <section id="home" className="relative min-h-[90svh] w-full flex flex-col justify-center overflow-hidden bg-white">
        <HeroBackground />

        {/* Clean, Elegant Container */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pt-32 pb-24 flex flex-col lg:flex-row items-center justify-between">

          {/* Main Typography - Left Aligned for Editorial Feel */}
          <div className="relative z-20 w-full lg:w-3/5 flex flex-col pointer-events-none mt-10 lg:mt-0">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[3.5rem] md:text-7xl lg:text-[8.5rem] font-medium leading-[0.9] tracking-tight text-slate-900"
            >
              {t('home.hero.line1')} <br />
              <span className="italic font-serif text-transparent bg-clip-text bg-gradient-to-r from-brand-coral via-brand-orange to-brand-blue pr-4">{t('home.hero.line2')}</span><br />
              {t('home.hero.line3')} <br />
              {t('home.hero.line4')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 mb-20 lg:mb-12 text-lg md:text-xl text-slate-600 max-w-lg font-light tracking-wide leading-relaxed"
            >
              {t('home.hero.subtitle')}
            </motion.p>
          </div>

          {/* Creative Showcase Collage */}
          <div className="relative z-10 w-full lg:w-1/2 mt-16 lg:mt-0 h-[450px] md:h-[600px] flex items-center justify-center pointer-events-auto">

            {/* Branding - Main Large Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-[5%] top-0 w-[55%] aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10 z-20 group"
            >
              <Image src="/Portofolio/11.png" alt="Branding & Visual Identity" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-semibold tracking-wider uppercase inline-block">Branding</span>
              </div>
            </motion.div>

            {/* Social Media - Square Floating Left */}
            <motion.div
              initial={{ opacity: 0, x: -40, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 bottom-[10%] w-[45%] aspect-square rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10 z-30 group"
            >
              <Image src="/Portofolio/A.png" alt="Social Media Campaigns" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-5 left-5 right-5">
                <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-semibold tracking-wider uppercase inline-block">Social Media</span>
              </div>
            </motion.div>

            {/* Photography - Landscape Floating Top Left */}
            <motion.div
              initial={{ opacity: 0, y: -30, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-[5%] top-[10%] w-[40%] aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10 z-10 group"
            >
              <Image src="/Portofolio/Golf4.jpg" alt="Photography & Content" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-semibold tracking-wider uppercase inline-block">Content</span>
              </div>
            </motion.div>

            {/* Video / Reels - Floating Small Bottom Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1.2,
                delay: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute right-[-2%] bottom-[0%] w-[30%] aspect-[9/16] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)] border border-white/10 z-40 group"
            >

              <VideoPlayer
                url="https://www.youtube.com/watch?v=6fnzWfg9v2Q"
                isBackground={true}
                className="w-full h-full transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-brand-navy/30 mix-blend-overlay" />



            </motion.div>

          </div>
        </div>

      {/* Premium Bottom Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-0 left-0 w-full border-t border-slate-200 bg-white/80 backdrop-blur-xl z-20"
      >
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-10 md:gap-16">
            <div>
              <p className="text-2xl font-bold text-slate-900">50+</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-1">
                {t('home.stats.brandsServed')}
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-200"></div>

            <div>
              <p className="text-2xl font-bold text-slate-900">500+</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-1">
                {t('home.stats.creativeAssets')}
              </p>
            </div>

            <div className="hidden sm:block w-px h-8 bg-slate-200"></div>

            <div>
              <p className="text-2xl font-bold text-slate-900">100M+</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-1">
                {t('home.stats.totalReach')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-teal"></span>
            </span>

            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
              {t('home.stats.available')}
            </span>
          </div>

        </div>
      </motion.div>
      </section>



      {/* 5. Portfolio Preview - Premium Horizontal Showcase */}
      <section
        id="services"
        className="relative py-32 bg-white overflow-hidden flex flex-col items-center"
      >

        {/* BACKGROUND GLOW */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-coral/5 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 blur-[140px] rounded-full pointer-events-none" />

        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-blue-400/20 blur-[250px] -z-10 pointer-events-none"
        />

        {/* Additional Centered Glow (User Request) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-brand-blue/10 blur-[180px] rounded-full pointer-events-none" />

        <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

          {/* BIG BG TEXT */}
          <div className="absolute inset-x-0 top-20 flex justify-center pointer-events-none">
            <h2 className="text-[100px] md:text-[180px] font-serif font-bold tracking-[0.2em] text-slate-900/[0.04] select-none">
              {t('home.services.bgText')}
            </h2>
          </div>

          {/* HEADING */}
          <div className="text-center relative z-10 mb-20">
            <h2 className="text-6xl md:text-7xl font-medium tracking-tight text-slate-900 mb-6">
              {t('home.services.title1')}{" "}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-coral via-brand-orange to-brand-blue">
                {t('home.services.title2')}
              </span>
            </h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
              {t('home.services.subtitle')}
            </p>
          </div>

          {/* Horizontal Showcase */}
          <div className="relative w-full flex items-center mt-12">

            {/* Left Control */}
            <div className="absolute -left-4 md:-left-8 z-30 hidden sm:flex">
              <button
                onClick={scrollPortfolioLeft}
                className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-slate-800 shadow-[0_10px_30px_rgba(15,23,42,.12)] hover:scale-[1.08] transition-transform duration-300 border border-slate-100"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>

            {/* Scroll Container */}
            <div
              ref={portfolioScrollRef}
              className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide py-16 px-[5vw] items-center w-full"
              style={{
                // Hide scrollbar
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
                perspective: '1500px',
              }}
            >
              {portfolioDisplay.map((item, i) => (
                <PortfolioCard
                  key={i}
                  item={item}
                  index={i}
                  containerRef={portfolioScrollRef}
                  router={router}
                />
              ))}
            </div>

            {/* Right Control */}
            <div className="absolute -right-4 md:-right-8 z-30 hidden sm:flex">
              <button
                onClick={scrollPortfolioRight}
                className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-slate-800 shadow-[0_10px_30px_rgba(15,23,42,.12)] hover:scale-[1.08] transition-transform duration-300 border border-slate-100"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>


        </div>
      </section >


      {/* Infinite Marquee Gallery */}
      <section
        className="
    relative
    w-full
    overflow-hidden
    h-[520px]
    [perspective:2000px]
    bg-[#FDFBF7]
    border-y border-gray-100
  "
      >
        {/* Subtle Grid Lines */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-50" style={{
          backgroundImage: `linear-gradient(rgba(150,160,180,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(150,160,180,0.2) 1px, transparent 1px)`,
          backgroundSize: '14px 14px'
        }} />

        {/* Heading */}
        <div className="absolute top-12 inset-x-0 flex justify-center z-10 pointer-events-none">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-slate-900 text-center px-4">
            {t('home.tools.title1')}{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-coral via-brand-orange to-brand-blue">
              {t('home.tools.title2')}
            </span>
          </h2>
        </div>

        <div
          className="relative w-full h-full pt-16"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {/* Fade kiri */}
          <div className="absolute left-0 top-0 h-full w-40 bg-gradient-to-r from-[#FDFBF7] via-[#FDFBF7]/90 to-transparent z-50" />

          {/* Fade kanan */}
          <div className="absolute right-0 top-0 h-full w-40 bg-gradient-to-l from-[#FDFBF7] via-[#FDFBF7]/90 to-transparent z-50" />

          {marqueeItems.map((item, i) => (
            <CarouselItem
              key={i}
              item={item}
              index={i}
              progress={progress}
              itemsCount={marqueeItems.length}
            />
          ))}

          {/* CTA */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50">
            <button
              className="
        bg-[#E75B4B]
        text-white
        px-8
        py-4
        rounded-full
        font-semibold
        shadow-xl
        hover:scale-105
        transition-all
      "
            >
              {t('home.tools.cta')}
            </button>
          </div>
        </div>
      </section>

      {/* 7. ClientStories */}
      < ClientStories />

      <div id="contact">
        <CinematicFooter hidePortfolioButton={true} />
      </div>

      {/* Page Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)", scale: 0.95 }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)", scale: 1 }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)", scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/90 overflow-hidden"
          >
            {/* Subtle Grid Lines */}
            <div className="absolute inset-0 z-0 pointer-events-none" style={{
              backgroundImage: `linear-gradient(rgba(150,160,180,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(150,160,180,0.15) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }} />

            {/* Typography Animation */}
            <motion.h2
              initial={{ opacity: 0, scale: 0.9, y: 20, filter: "blur(15px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 text-6xl md:text-8xl font-serif font-medium tracking-tight text-slate-900 drop-shadow-sm"
            >
              {transitionTarget}
            </motion.h2>

            {/* Floating UI Elements */}
            <motion.div
              initial={{ opacity: 0, y: 40, x: -20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/3 left-1/4 w-14 h-14 bg-white rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center justify-center border border-slate-100"
            >
              <PenTool className="w-6 h-6 text-brand-coral" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -40, x: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center justify-center border border-slate-100"
            >
              <Camera className="w-7 h-7 text-brand-blue" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
              transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/4 right-1/3 w-12 h-12 bg-white rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center justify-center border border-slate-100"
            >
              <Smartphone className="w-5 h-5 text-brand-teal" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div >
  )
}
