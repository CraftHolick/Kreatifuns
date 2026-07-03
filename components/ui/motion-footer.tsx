
"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useLanguage } from "@/components/language-context";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES
// -------------------------------------------------------------------------
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');

.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(220,38,38,0.3)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px rgba(220,38,38,0.5)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

/* Theme-adaptive Grid Background */
.footer-bg-grid {
  background-size: 14px 14px;
  background-image: 
    linear-gradient(to right, rgba(150,160,180,0.15) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(150,160,180,0.15) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

/* Theme-adaptive Aurora Glow */
.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%, 
    rgba(200,210,230,0.5) 0%, 
    rgba(240,196,196,0.4) 40%, 
    transparent 70%
  );
}

/* Glass Pill Theming */
.footer-glass-pill {
  background: rgba(255,255,255,0.7);
  box-shadow: 
      0 10px 30px -10px rgba(0,0,0,0.05), 
      inset 0 1px 1px rgba(255,255,255,0.8), 
      inset 0 -1px 2px rgba(0,0,0,0.02);
  border: 1px solid rgba(200,210,230,0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  color: #1E2A4A;
}

.footer-glass-pill:hover {
  background: rgba(255,255,255,0.9);
  border-color: rgba(150,160,180,0.4);
  box-shadow: 
      0 20px 40px -10px rgba(0,0,0,0.08), 
      inset 0 1px 1px rgba(255,255,255,0.9);
  color: #0F172A;
}

/* Giant Background Text Masking */
.footer-giant-bg-text {
  font-size: 26vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(0,0,0,0.03);
  background: linear-gradient(180deg, rgba(0,0,0,0.08) 0%, transparent 60%);
  -webkit-background-clip: text;
  background-clip: text;
}

/* Metallic Text Glow */
.footer-text-glow {
  background: #1E2A4A;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: none;
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE (Zero Dependency)
// -------------------------------------------------------------------------
export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
    React.AnchorHTMLAttributes<HTMLAnchorElement> & {
        as?: React.ElementType;
    };

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
    ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
        const localRef = useRef<HTMLElement>(null);

        useEffect(() => {
            if (typeof window === "undefined") return;
            const element = localRef.current;
            if (!element) return;

            const ctx = gsap.context(() => {
                const handleMouseMove = (e: MouseEvent) => {
                    const rect = element.getBoundingClientRect();
                    const h = rect.width / 2;
                    const w = rect.height / 2;
                    const x = e.clientX - rect.left - h;
                    const y = e.clientY - rect.top - w;

                    gsap.to(element, {
                        x: x * 0.4,
                        y: y * 0.4,
                        rotationX: -y * 0.15,
                        rotationY: x * 0.15,
                        scale: 1.05,
                        ease: "power2.out",
                        duration: 0.4,
                    });
                };

                const handleMouseLeave = () => {
                    gsap.to(element, {
                        x: 0,
                        y: 0,
                        rotationX: 0,
                        rotationY: 0,
                        scale: 1,
                        ease: "elastic.out(1, 0.3)",
                        duration: 1.2,
                    });
                };

                element.addEventListener("mousemove", handleMouseMove as any);
                element.addEventListener("mouseleave", handleMouseLeave);

                return () => {
                    element.removeEventListener("mousemove", handleMouseMove as any);
                    element.removeEventListener("mouseleave", handleMouseLeave);
                };
            }, element);

            return () => ctx.revert();
        }, []);

        return (
            <Component
                ref={(node: HTMLElement) => {
                    (localRef as any).current = node;
                    if (typeof forwardedRef === "function") forwardedRef(node);
                    else if (forwardedRef) (forwardedRef as any).current = node;
                }}
                className={cn("cursor-pointer", className)}
                {...props}
            >
                {children}
            </Component>
        );
    }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT
// -------------------------------------------------------------------------
const MarqueeItem = ({ t }: { t: (key: string) => string }) => (
    <div className="flex items-center space-x-12 px-6">
        <span>{t('footer.marquee.1')}</span> <span className="text-slate-300">✦</span>
        <span>{t('footer.marquee.2')}</span> <span className="text-slate-300">✦</span>
        <span>{t('footer.marquee.3')}</span> <span className="text-slate-300">✦</span>
        <span>{t('footer.marquee.4')}</span> <span className="text-slate-300">✦</span>
        <span>{t('footer.marquee.5')}</span> <span className="text-slate-300">✦</span>
    </div>
);

export function CinematicFooter({ hidePortfolioButton = false }: { hidePortfolioButton?: boolean }) {
    const { t } = useLanguage();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const giantTextRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;
        if (!wrapperRef.current) return;

        // React strict mode compatible GSAP context cleanup
        const ctx = gsap.context(() => {
            // Background Parallax
            gsap.fromTo(
                giantTextRef.current,
                { y: "10vh", scale: 0.8, opacity: 0 },
                {
                    y: "0vh",
                    scale: 1,
                    opacity: 1,
                    ease: "power1.out",
                    scrollTrigger: {
                        trigger: wrapperRef.current,
                        start: "top 80%",
                        end: "bottom bottom",
                        scrub: 1,
                    },
                }
            );

            // Staggered Content Reveal
            gsap.fromTo(
                [headingRef.current, linksRef.current],
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: wrapperRef.current,
                        start: "top 40%",
                        end: "bottom bottom",
                        scrub: 1,
                    },
                }
            );
        }, wrapperRef);

        return () => ctx.revert();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: STYLES }} />

            {/* 
        The "Curtain Reveal" Wrapper:
        It sits in standard flow. Because it has clip-path, its contents
        are ONLY visible within its bounding box. 
      */}
            <div
                ref={wrapperRef}
                className="relative h-screen w-full"
                style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
            >
                {/* The actual footer stays fixed to the viewport underneath everything */}
                <footer className="fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-white text-slate-900 cinematic-footer-wrapper">

                    {/* Ambient Light & Grid Background */}
                    <div className="footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[80px] pointer-events-none z-0" />
                    <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

                    {/* Giant background text */}
                    <div
                        ref={giantTextRef}
                        className="footer-giant-bg-text absolute -bottom-[5vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none"
                    >
                        KREATIFUNS
                    </div>

                    {/* 1. Diagonal Sleek Marquee (Top of footer) */}
                    <div className="absolute top-12 left-0 w-full overflow-hidden border-y border-slate-200/50 bg-white/80 backdrop-blur-md py-4 z-10 -rotate-2 scale-110 shadow-[0_0_40px_rgba(0,0,0,0.03)]">
                        <div className="flex w-max animate-footer-scroll-marquee text-xs md:text-sm font-bold tracking-[0.3em] text-slate-500 uppercase">
                            <MarqueeItem t={t} />
                            <MarqueeItem t={t} />
                        </div>
                    </div>

                    {/* 2. Main Center Content */}
                    <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-20 w-full max-w-5xl mx-auto">
                        <div ref={headingRef} className="flex flex-col items-center">
                            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight mb-6 text-center text-slate-900">
                                {t('footer.heading1')}{" "}
                                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FF5A5F] via-[#F7B34C] to-[#3D8BFF]">
                                    {t('footer.heading2')}
                                </span>{" "}
                                {t('footer.heading3')}
                            </h2>
                            <p className="text-lg md:text-xl text-slate-600 mb-12 text-center max-w-2xl mx-auto">
                                {t('footer.subtitle')}
                            </p>
                        </div>

                        <div ref={linksRef} className="flex flex-col items-center gap-6 w-full">
                            <div className="flex flex-wrap justify-center gap-4 w-full">
                                <MagneticButton as="a" href="https://wa.me/6281219944142" target="_blank" rel="noopener noreferrer" className="px-10 py-5 rounded-full font-bold text-sm md:text-base hover:scale-105 transition-all duration-300 shadow-lg bg-[#1E2A4A] text-white">
                                    {t('footer.cta')}
                                </MagneticButton>
                                {!hidePortfolioButton && (
                                    <MagneticButton as="a" href="#portfolio" className="footer-glass-pill px-10 py-5 rounded-full text-slate-900 font-bold text-sm md:text-base">
                                        {t('footer.portfolio')}
                                    </MagneticButton>
                                )}
                            </div>

                            <div className="flex flex-wrap justify-center gap-3 md:gap-6 w-full mt-2">
                                {[
                                    { name: 'Instagram', href: 'https://www.instagram.com/kreatifuns/' },
                                    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/kreatifuns/' },
                                    { name: 'Facebook', href: 'https://www.facebook.com/kreatifuns/' },
                                    { name: 'Twitter', href: 'https://twitter.com/kreatifuns' },
                                ].map((s) => (
                                    <MagneticButton key={s.name} as="a" href={s.href} target="_blank" rel="noopener noreferrer" className="footer-glass-pill px-6 py-3 rounded-full text-slate-500 font-medium text-xs md:text-sm hover:text-slate-900">
                                        {s.name}
                                    </MagneticButton>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 3. Bottom Bar / Credits */}
                    <div className="relative z-20 w-full pb-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">

                        {/* Copyright */}
                        <div className="text-slate-500 text-[10px] md:text-xs font-semibold tracking-widest uppercase order-2 md:order-1">
                            © {new Date().getFullYear()} Kreatifuns Studio. {t('footer.copyright')}
                        </div>

                        <div className="footer-glass-pill px-6 py-3 rounded-full flex items-center gap-3 order-1 md:order-2 cursor-default">
                            <span className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                                {t('footer.craftedWith')}
                            </span>

                            <span className="animate-footer-heartbeat text-sm text-red-500">
                                ❤
                            </span>

                            <span className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                                {t('footer.by')}
                            </span>

                            <Image
                                src="/Logos.png"
                                alt="Kreatifuns"
                                width={100}
                                height={50}
                                priority
                                className="h-12 w-auto object-contain"
                            />
                        </div>

                        {/* Back to top */}
                        <MagneticButton
                            as="button"
                            onClick={scrollToTop}
                            className="w-12 h-12 rounded-full footer-glass-pill flex items-center justify-center text-slate-500 hover:text-slate-900 group order-3"
                        >
                            <svg className="w-5 h-5 transform group-hover:-translate-y-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                            </svg>
                        </MagneticButton>

                    </div>
                </footer>
            </div>
        </>
    );
}

