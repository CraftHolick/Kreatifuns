"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// ─── Wall Card ───────────────────────────────────────────────────────────────

const WallCard = ({ src, w, h }: { src: string; w: number; h: number }) => (
  <motion.div
    className="relative group shrink-0"
    style={{ width: w, height: h }}
    whileHover={{ y: -6, scale: 1.03 }}
    transition={{ type: "spring", stiffness: 350, damping: 25 }}
  >
    <div
      className="relative w-full h-full rounded-[28px] overflow-hidden bg-white"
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
        className="object-cover transition-all duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
    </div>

    {/* Ground shadow */}
    <div
      className="absolute left-1/2 top-full"
      style={{
        width: w * 0.7,
        height: 35,
        transform: "translateX(-50%)",
        background: "radial-gradient(circle, rgba(0,0,0,.12), transparent 70%)",
        filter: "blur(18px)",
      }}
    />
  </motion.div>
);

// ─── Wall card definitions ───────────────────────────────────────────────────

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

  // LEFT SIDE
  { src: "/Portofolio/6.png", x: 20, y: 50, w: 100, h: 100, rotateY: -40, origin: "right center" },
  { src: "/Portofolio/7.png", x: 5, y: 155, w: 115, h: 115, rotateY: -40, origin: "right center" },
  { src: "/Portofolio/8.png", x: -15, y: 274, w: 130, h: 100, rotateY: -40, origin: "right center" },
  { src: "/Portofolio/9.png", x: 5, y: 377, w: 115, h: 120, rotateY: -40, origin: "right center" },
  { src: "/Portofolio/10.png", x: 20, y: 500, w: 100, h: 100, rotateY: -40, origin: "right center" },

  { src: "/Portofolio/11.png", x: 105, y: 410, w: 155, h: 155, rotateY: -25, origin: "right center" },
  { src: "/Portofolio/A.png", x: 440, y: 410, w: 155, h: 155, rotateY: 25, origin: "left center" },

  // RIGHT SIDE
  { src: "/Portofolio/Golf4.jpg", x: 580, y: 125, w: 110, h: 110, rotateY: 35, origin: "left center" },
  { src: "/Portofolio/C.png", x: 585, y: 240, w: 130, h: 115, rotateY: 35, origin: "left center" },
  { src: "/Portofolio/Bhava3.jpg", x: 580, y: 360, w: 120, h: 120, rotateY: 35, origin: "left center" },
  { src: "/Portofolio/17.png", x: 580, y: 485, w: 110, h: 110, rotateY: 35, origin: "left center" },

  // BOTTOM HERO
  { src: "/Portofolio/Golf2.jpg", x: 270, y: 408, w: 165, h: 165 },
];

// ─── Main Component ──────────────────────────────────────────────────────────

export function PortfolioWall() {
  return (
    <motion.div
      className="relative flex justify-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div
        className="relative"
        style={{ width: 720, height: 700 }}
      >
        {wallCards.map((card, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: card.x,
              top: card.y,
              transform: `perspective(1200px) rotateY(${card.rotateY || 0}deg)`,
              transformOrigin: card.origin || "center center",
              transformStyle: "preserve-3d",
            }}
          >
            <WallCard src={card.src} w={card.w} h={card.h} />
          </div>
        ))}
      </div>
    </motion.div>
  );
}
