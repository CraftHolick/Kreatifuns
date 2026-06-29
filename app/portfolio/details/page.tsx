"use client"

import {
  motion,
  AnimatePresence,
} from "framer-motion"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, LayoutList, LineChart, Rotate3D } from "lucide-react"
import { CinematicFooter } from "@/components/ui/motion-footer"
import { HeroBackground } from "@/components/ui/hero-background"

// Appreciation Wall Card
const WallCard = ({
  src,
  w,
  h,
}: {
  src: string
  w: number
  h: number
}) => {
  return (
    <motion.div
      className="relative group shrink-0"
      style={{
        width: w,
        height: h,
      }}
      whileHover={{
        y: -6,
        scale: 1.03,
      }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 25,
      }}
    >
      <div
        className="
          relative
          w-full
          h-full
          rounded-[28px]
          overflow-hidden
          bg-white
        "
        style={{
          boxShadow: `
            0 30px 60px rgba(0,0,0,.08),
            0 10px 25px rgba(0,0,0,.05),
            inset 0 1px 0 rgba(255,255,255,.9)
          `,
        }}
      >
        <Image
          src={src}
          alt=""
          fill
          className="
            object-cover
            transition-all
            duration-500
            group-hover:scale-105
          "
        />

        {/* Overlay */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/40
            via-transparent
            to-transparent
            opacity-0
            group-hover:opacity-100
            transition
          "
        />
      </div>

      {/* Shadow */}
      <div
        className="absolute left-1/2 top-full"
        style={{
          width: w * 0.7,
          height: 35,
          transform: "translateX(-50%)",
          background:
            "radial-gradient(circle, rgba(0,0,0,.12), transparent 70%)",
          filter: "blur(18px)",
        }}
      />
    </motion.div>
  )
}

// Column-based wall data matching Mohan reference layout
// 5 columns: outer=small, inner=medium, center=large
const wallCards = [
  // TOP
  { src: "/Portofolio/1.png", x: 270, y: 60, w: 165, h: 165 },

  // ROW 2
  { src: "/Portofolio/Poster1.png", x: 105, y: 90, w: 155, h: 155, rotateY: -25, origin: "right center" },
  { src: "/Portofolio/2.png", x: 443, y: 90, w: 155, h: 155, rotateY: 25, origin: "left center" },

  // HERO
  { src: "/Portofolio/3.png", x: 265, y: 228, w: 175, h: 175 },

  // ROW 3
  { src: "/Portofolio/5.png", x: 100, y: 250, w: 155, h: 155, rotateY: -25, origin: "right center" },
  { src: "/Portofolio/4.png", x: 445, y: 250, w: 155, h: 155, rotateY: 25, origin: "left center" },

  // ROW 4
  { src: "/Portofolio/6.png", x: 20, y: 50, w: 100, h: 100, rotateY: -40, origin: "right center" },
  { src: "/Portofolio/7.png", x: 5, y: 155, w: 115, h: 115, rotateY: -40, origin: "right center" },
  { src: "/Portofolio/8.png", x: -15, y: 274, w: 130, h: 100, rotateY: -40, origin: "right center" },
  { src: "/Portofolio/9.png", x: 5, y: 377, w: 115, h: 120, rotateY: -40, origin: "right center" },
  { src: "/Portofolio/10.png", x: 20, y: 500, w: 100, h: 100, rotateY: -40, origin: "right center" },

  { src: "/Portofolio/11.png", x: 105, y: 410, w: 155, h: 155, rotateY: -25, origin: "right center" },

  { src: "/Portofolio/A.png", x: 440, y: 410, w: 155, h: 155, rotateY: 25, origin: "left center" },


  { src: "/Portofolio/Golf4.jpg", x: 580, y: 125, w: 110, h: 110, rotateY: 35, origin: "left center" },
  { src: "/Portofolio/C.png", x: 585, y: 240, w: 130, h: 115, rotateY: 35, origin: "left center" },
  { src: "/Portofolio/Bhava3.jpg", x: 580, y: 360, w: 120, h: 120, rotateY: 35, origin: "left center" },
  { src: "/Portofolio/17.png", x: 580, y: 485, w: 110, h: 110, rotateY: 35, origin: "left center" },

  // BOTTOM HERO
  { src: "/Portofolio/Golf2.jpg", x: 270, y: 408, w: 165, h: 165 },
]

export default function PortfolioDetails() {
  const servicesList = [
    "Photography",
    "Brand Visual Identity",
    "Social Media Management",
    "Website UI/UX",
    "Vidography"
  ]

  const [serviceIndex, setServiceIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setServiceIndex((prev) => (prev + 1) % servicesList.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (<div className="relative min-h-screen bg-[#FDFBF7]">


    {/* Hero Section */}
    <section className="relative pt-32 pb-16 overflow-hidden">
      <HeroBackground />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-gray-600 mb-6 shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2"></span>
            Creative Portfolio
          </div>
          <div className="h-[120px] md:h-[160px] flex items-center justify-center mb-6 w-full">
            <AnimatePresence mode="wait">
              <motion.h1
                key={serviceIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium mb-8 tracking-tight leading-[0.9] text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-center px-4"
              >
                {servicesList[serviceIndex]}
              </motion.h1>
            </AnimatePresence>
          </div>
        </motion.div>
        <motion.h2
          className="text-6xl md:text-8xl lg:text-[8.5rem] font-serif font-medium mb-8 tracking-tight leading-[0.9]"
          style={{
            letterSpacing: "-0.03em",
            background: "linear-gradient(180deg, #1a1a2e 0%, #2d2d44 40%, #4a4a6a 70%, #6b6b8a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 4px 30px rgba(0,0,0,0.06))"
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Portofolio
        </motion.h2>

        <motion.div
          className="inline-flex items-center rounded-full px-6 py-2.5 text-sm font-medium tracking-wider uppercase"
          style={{
            background: "linear-gradient(135deg, rgba(0,20,209,0.08) 0%, rgba(0,20,209,0.04) 100%)",
            border: "1px solid rgba(0,20,209,0.15)",
            color: "rgba(0,20,209,0.7)",
            boxShadow: "0 0 30px rgba(0,20,209,0.06), inset 0 1px 0 rgba(255,255,255,0.8)",
            backdropFilter: "blur(20px)"
          }}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          A Thread by Kreatifuns
        </motion.div>

        <motion.div
          className="relative z-10 flex justify-center mt-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div
            className="relative"
            style={{
              width: 720,
              height: 700,
            }}
          >
            {wallCards.map((card, i) => (

              <div
                key={i}
                className="absolute"
                style={{
                  left: card.x,
                  top: card.y,
                  transform: `
      perspective(1200px)
      rotateY(${card.rotateY || 0}deg)
    `,

                  transformOrigin:
                    card.origin || "center center",

                  transformStyle: "preserve-3d",

                }}
              >
                <WallCard
                  src={card.src}
                  w={card.w}
                  h={card.h}
                />
              </div>
            ))}
          </div>
        </motion.div>


      </div>
    </section>

    {/* ═══════════════════════════════════════════════════════════════
        APPRECIATIONS WALL — Premium Dense Card Wall (Light Theme)
    ═══════════════════════════════════════════════════════════════ */}
    <section className="relative bg-[#FDFBF7] py-28 md:py-36 overflow-hidden border-t border-gray-200/50">

      {/* Center Grid Only */}
      <div
        className="
    absolute
    left-1/2
    top-[58%]
    -translate-x-1/2
    -translate-y-1/2
    w-[900px]
    h-[700px]
    z-0
    pointer-events-none
  "
        style={{
          backgroundImage: `
      linear-gradient(
        rgba(15,23,42,0.05) 1px,
        transparent 1px
      ),
      linear-gradient(
        90deg,
        rgba(15,23,42,0.05) 1px,
        transparent 1px
      )
    `,
          backgroundSize: "24px 24px",

          maskImage: `
      radial-gradient(
        ellipse 70% 60% at center,
        black 35%,
        rgba(0,0,0,.7) 55%,
        transparent 100%
      )
    `,

          WebkitMaskImage: `
      radial-gradient(
        ellipse 70% 60% at center,
        black 35%,
        rgba(0,0,0,.7) 55%,
        transparent 100%
      )
    `,
        }}
      />
      <div
        className="
    absolute
    left-1/2
    top-[58%]
    -translate-x-1/2
    -translate-y-1/2
    w-[1000px]
    h-[700px]
    rounded-full
    pointer-events-none
    z-0
  "
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.85) 0%, transparent 75%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="
    absolute
    inset-0
    pointer-events-none
    z-0
  "
        style={{
          background: `
      radial-gradient(
        ellipse at center,
        transparent 45%,
        rgba(253,251,247,.4) 75%,
        rgba(253,251,247,.95) 100%
      )
    `
        }}
      />

      {/* ── Soft ambient glow ── */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[300px] bg-[#0014D1]/[0.02] blur-[120px] rounded-full pointer-events-none z-0" />

      {/* ── HEADING ── */}
      <div className="relative z-10 text-center mb-20">

      </div>

      <div
        className="
    absolute
    left-1/2
    top-[58%]
    -translate-x-1/2
    -translate-y-1/2
    w-[800px]
    h-[800px]
    rounded-full
    pointer-events-none
    z-0
  "
        style={{
          background:
            "radial-gradient(circle, rgba(61,139,255,.06) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />



      {/* ── Social Footer inside Appreciations ── */}
      <motion.div
        className="relative z-10 flex justify-center mt-15
         mb-0"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="flex items-center gap-6 rounded-full px-7 py-3.5 text-sm font-medium" style={{
          background: "rgba(255,255,255,0.8)",
          border: "1px solid rgba(0,0,0,0.08)",
          backdropFilter: "blur(20px)",
          color: "rgba(0,0,0,0.5)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03) inset"
        }}>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg leading-none text-gray-800">𝕏</span>
            <span className="text-pink-500">📸</span>
            <span>@kreatifuns</span>
          </div>
          <div className="w-px h-4 bg-gray-200"></div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-blue-600 text-lg leading-none">Bē</span>
            <span className="text-red-500">📌</span>
            <span>Kreatifuns Visuals</span>
          </div>
        </div>
      </motion.div>
    </section>


    {/* Navigation */}
    <div className="absolute top-6 left-6 md:top-8 md:left-8 z-50">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-all font-medium bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-gray-200 shadow-sm hover:scale-105">
        <ChevronLeft size={20} />
        Back to Home
      </Link>
    </div>




    <CinematicFooter hidePortfolioButton />
  </div>
  )
}
