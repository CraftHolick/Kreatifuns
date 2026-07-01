"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { isVideoUrl } from "@/data/projects";
import { VideoPlayer } from "@/components/ui/video-player";

// ─── Wall Card ───────────────────────────────────────────────────────────────

const WallCard = ({ src, type = "image", w, h }: { src: string; type?: "image" | "video"; w: number; h: number }) => (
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
      {type === "video" || isVideoUrl(src) ? (
        <VideoPlayer
          url={src}
          isBackground={true}
          className="w-full h-full transition-all duration-500 group-hover:scale-105"
        />
      ) : (
        <Image
          src={src}
          alt=""
          fill
          className="object-cover transition-all duration-500 group-hover:scale-105"
        />
      )}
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

const wallCardLayouts = [
  // TOP
  { x: 270, y: 60, w: 165, h: 165 },

  // ROW 2
  { x: 105, y: 90, w: 155, h: 155, rotateY: -25, origin: "right center" },
  { x: 443, y: 90, w: 155, h: 155, rotateY: 25, origin: "left center" },

  // HERO
  { x: 265, y: 228, w: 175, h: 175 },

  // ROW 3
  { x: 100, y: 250, w: 155, h: 155, rotateY: -25, origin: "right center" },
  { x: 445, y: 250, w: 155, h: 155, rotateY: 25, origin: "left center" },

  // LEFT SIDE
  { x: 20, y: 50, w: 100, h: 100, rotateY: -40, origin: "right center" },
  { x: 5, y: 155, w: 115, h: 115, rotateY: -40, origin: "right center" },
  { x: -15, y: 274, w: 130, h: 100, rotateY: -40, origin: "right center" },
  { x: 5, y: 377, w: 115, h: 120, rotateY: -40, origin: "right center" },
  { x: 20, y: 500, w: 100, h: 100, rotateY: -40, origin: "right center" },

  { x: 105, y: 410, w: 155, h: 155, rotateY: -25, origin: "right center" },
  { x: 440, y: 410, w: 155, h: 155, rotateY: 25, origin: "left center" },

  // RIGHT SIDE
  { x: 580, y: 125, w: 110, h: 110, rotateY: 35, origin: "left center" },
  { x: 585, y: 240, w: 130, h: 115, rotateY: 35, origin: "left center" },
  { x: 580, y: 360, w: 120, h: 120, rotateY: 35, origin: "left center" },
  { x: 580, y: 485, w: 110, h: 110, rotateY: 35, origin: "left center" },

  // BOTTOM HERO
  { x: 270, y: 408, w: 165, h: 165 },
];

const defaultDummyImages = [
  "/Portofolio/1.png", "/Portofolio/Poster1.png", "/Portofolio/2.png",
  "/Portofolio/3.png", "/Portofolio/5.png", "/Portofolio/4.png",
  "/Portofolio/6.png", "/Portofolio/7.png", "/Portofolio/8.png",
  "/Portofolio/9.png", "/Portofolio/10.png", "/Portofolio/11.png",
  "/Portofolio/A.png", "/Portofolio/Golf4.jpg", "/Portofolio/C.png",
  "/Portofolio/Bhava3.jpg", "/Portofolio/17.png", "/Portofolio/Golf2.jpg",
];

// USER: Ganti dummy assets di bawah ini sesuai dengan gambar/video aslinya nanti
const serviceAssets: Record<string, { type: "image" | "video"; items: string[] }> = {
  "video-production": {
    type: "video",
    items: [
      "https://www.youtube.com/shorts/6fnzWfg9v2Q?feature=share",
      "https://www.youtube.com/shorts/10GjkYLolR0?feature=share",
      "https://www.youtube.com/shorts/DcVNYbC-dC8?feature=share",
      "https://www.youtube.com/shorts/vJ68w3K0w_M?feature=share",
      "https://www.youtube.com/shorts/FhV7FpYl3gQ?feature=share",
      "https://www.youtube.com/shorts/6fnzWfg9v2Q?feature=share",
      "https://www.youtube.com/shorts/we-ciuFi6N4?feature=share",
      "https://www.youtube.com/shorts/tU6tJd2r2uM?feature=share",
      "https://www.youtube.com/shorts/6fnzWfg9v2Q?feature=share",
      "https://www.youtube.com/shorts/10GjkYLolR0?feature=share",
      "https://www.youtube.com/shorts/DcVNYbC-dC8?feature=share",
      "https://www.youtube.com/shorts/FhV7FpYl3gQ?feature=share",
      // Tambahkan URL YouTube lainnya di sini
    ],
  },
  "photography": {
    type: "image",
    items: [
      "/Portofolio/Bhava3.jpg", "/Portofolio/Golf2.jpg", "/Portofolio/Golf4.jpg",
      "/Portofolio/J1.jpg", "/Portofolio/10.png", "/Portofolio/11.png",
      // ...tambahkan gambar lainnya (minimal 1, akan diulang otomatis sampai pas layout)
    ],
  },
  "brand-visual-identity": {
    type: "image",
    items: [
      "/Portofolio/Poster1.png", "/Portofolio/17.png", "/Portofolio/20.png",
      "/Portofolio/21.png", "/Portofolio/22.png",
    ],
  },
  "website-uiux": {
    type: "image",
    items: [
      "/Portofolio/6.png", "/Portofolio/1.png", "/Portofolio/3.png",
      "/Portofolio/23.png", "/Portofolio/5.png", "/Portofolio/24.png", "/Portofolio/25.png",
    ],
  },
  "social-media-management": {
    type: "image",
    items: [
      "/Portofolio/4.png", "/Portofolio/Bhava.jpg", "/Portofolio/A.png",
      "/Portofolio/C.png", "/Portofolio/B.png", "/Portofolio/18.png", "/Portofolio/19.png",
    ],
  }
};

// ─── Main Component ──────────────────────────────────────────────────────────

export function PortfolioWall({ serviceSlug }: { serviceSlug?: string }) {
  // Ambil konfigurasi asset untuk service ini, atau fallback ke default
  const assetsConfig = serviceSlug && serviceAssets[serviceSlug]
    ? serviceAssets[serviceSlug]
    : { type: "image" as const, items: defaultDummyImages };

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
        {wallCardLayouts.map((layout, i) => {
          // Loop array items jika jumlah item kurang dari jumlah layout (18 cards)
          const src = assetsConfig.items[i % assetsConfig.items.length];
          const type = assetsConfig.type;

          return (
            <div
              key={i}
              className="absolute"
              style={{
                left: layout.x,
                top: layout.y,
                transform: `perspective(1200px) rotateY(${layout.rotateY || 0}deg)`,
                transformOrigin: layout.origin || "center center",
                transformStyle: "preserve-3d",
              }}
            >
              <WallCard src={src} type={type} w={layout.w} h={layout.h} />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
