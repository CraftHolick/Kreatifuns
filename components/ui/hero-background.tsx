import { cn } from "@/lib/utils";
import React from "react";

export const HeroBackground = ({ className }: { className?: string }) => {
  return (
    <div className={cn("absolute inset-0 z-0 overflow-hidden bg-[#FAFBFC]", className)}>
      {/* Premium Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
      linear-gradient(
        rgba(15,23,42,0.06) 1px,
        transparent 1px
      ),
      linear-gradient(
        90deg,
        rgba(15,23,42,0.06) 1px,
        transparent 1px
      )
    `,
          backgroundSize: "14px 14px",
          maskImage:
            "radial-gradient(circle at center, black 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 45%, transparent 100%)",
        }}
      />

      {/* Soft Logo Color Glows / Mesh Gradient */}
      <div
        className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none opacity-15 mix-blend-multiply"
        style={{
          background: "radial-gradient(circle at center, #3D8BFF 0%, transparent 70%)"
        }}
      />
      <div
        className="absolute top-[20%] right-[0%] w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none opacity-12 mix-blend-multiply"
        style={{
          background: "radial-gradient(circle at center, #1DB6A5 0%, transparent 70%)"
        }}
      />
      <div
        className="absolute -bottom-[20%] left-[20%] w-[700px] h-[700px] rounded-full blur-[150px] pointer-events-none opacity-10 mix-blend-multiply"
        style={{
          background: "radial-gradient(circle at center, #FF4B5C 0%, transparent 70%)"
        }}
      />
      <div
        className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-8 mix-blend-multiply"
        style={{
          background: "radial-gradient(circle at center, #F7B34C 0%, transparent 70%)"
        }}
      />

      {/* Subtle Grain Texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>
    </div>
  );
};
