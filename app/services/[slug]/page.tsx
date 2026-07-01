"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { motion, useMotionValue, useAnimationFrame, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ArrowUpRight } from "lucide-react";
import { services, isVideoUrl, projects } from "@/data/projects";
import { WorkCard } from "@/components/ui/work-card";
import { VideoPlayer } from "@/components/ui/video-player";
import { PortfolioWall } from "@/components/ui/portfolio-wall";
import { HeroBackground } from "@/components/ui/hero-background";

// ─── Marquee Tool Item ────────────────────────────────────────────────────────

function ToolMarqueeItem({
  item,
  index,
  progress,
  itemsCount,
}: {
  item: { name: string; img: string };
  index: number;
  progress: any;
  itemsCount: number;
}) {
  const offset = useTransform(progress, (p: number) => {
    let o = ((index - p) % itemsCount + itemsCount) % itemsCount;
    if (o > itemsCount / 2) o -= itemsCount;
    return o;
  });
  const absOffset = useTransform(offset, Math.abs);
  const x = useTransform(offset, (o: number) => o * 200);
  const scale = useTransform(absOffset, (a: number) => Math.max(1.05 - a * 0.15, 0.4));
  const opacity = useTransform(absOffset, (a: number) => Math.max(1 - a * 0.15, 0));
  const zIndex = useTransform(absOffset, (a: number) => 100 - Math.round(a * 10));
  const filter = useTransform(absOffset, (a: number) => `blur(${Math.max(0, a - 1) * 1.5}px)`);

  return (
    <motion.div
      className="absolute left-1/2 top-[100px]"
      style={{ marginLeft: "-90px", x, scale, opacity, zIndex, filter }}
    >
      <Image
        src={item.img}
        alt={item.name}
        width={180}
        height={180}
        className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.18)]"
      />
      <p className="text-center text-sm font-medium text-slate-600 mt-3">{item.name}</p>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type Props = {
  params: Promise<{ slug: string }>;
};

export default function ServiceDetailPage({ params }: Props) {
  const { slug } = use(params);
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const serviceProjects = projects.filter((p) => p.serviceSlug === service.slug);
  const featuredProjects = service.featuredProjectSlugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter(Boolean) as typeof projects;

  // Tools carousel
  const progress = useMotionValue(0);
  const allTools = [...service.tools, ...service.tools];
  useAnimationFrame((_, delta) => {
    progress.set(progress.get() + delta * 0.0004);
  });

  const workflowGradients = [
    "linear-gradient(135deg,#F97316,#EC4899)",
    "linear-gradient(135deg,#EC4899,#A855F7)",
    "linear-gradient(135deg,#A855F7,#6366F1)",
    "linear-gradient(135deg,#6366F1,#14B8A6)",
    "linear-gradient(135deg,#14B8A6,#F97316)",
  ];

  return (
    <div className="w-full overflow-x-hidden">

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 1: HERO
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pb-16">
        <HeroBackground />

        {/* Hero image background */}
        <div className="absolute inset-0 z-0">
          {isVideoUrl(service.heroImage) ? (
            <VideoPlayer
              url={service.heroImage}
              isBackground={true}
              className="absolute inset-0 w-full h-full opacity-10"
            />
          ) : (
            <Image
              src={service.heroImage}
              alt={service.title}
              fill
              className="object-cover opacity-10"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/60 via-[#FDFBF7]/80 to-[#FDFBF7]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 backdrop-blur-sm px-5 py-2 text-sm font-medium text-gray-600 mb-8 shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-blue-500" />
            Creative Service
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-[6.5rem] font-serif font-medium tracking-tight leading-[0.95] text-gray-900 mb-8"
          >
            {service.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {service.shortDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-gray-900 text-white rounded-full px-8 py-4 text-sm font-semibold hover:bg-gray-800 transition-all hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start a Project <ArrowRight size={16} />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/80 backdrop-blur-sm px-8 py-4 text-sm font-semibold text-gray-700 hover:border-gray-400 transition-all"
            >
              ← All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 2: PORTFOLIO WALL (moved up – first thing after hero)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative py-24 md:py-32 bg-[#FDFBF7] overflow-hidden border-y border-gray-100">
        {/* Grid background */}
        <div
          className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] z-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
            maskImage: "radial-gradient(ellipse 70% 60% at center, black 35%, rgba(0,0,0,.7) 55%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at center, black 35%, rgba(0,0,0,.7) 55%, transparent 100%)",
          }}
        />
        {/* Soft glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none z-0" style={{ background: "radial-gradient(circle, rgba(61,139,255,.06) 0%, transparent 70%)", filter: "blur(120px)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">
              Portfolio
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-medium text-gray-900 tracking-tight mb-4">
              Our {service.title} Work
            </h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">
              A glimpse into every {service.title.toLowerCase()} project we've poured our creativity into.
            </p>
          </motion.div>

          <PortfolioWall serviceSlug={service.slug} />

          {/* CTA to full portfolio */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link
              href={`/portfolio/${slug}`}
              className="inline-flex items-center gap-3 bg-gray-900 text-white rounded-full px-10 py-5 text-sm font-semibold hover:bg-gray-800 transition-all hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              View Full Portfolio <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 3: WHY CHOOSE US (About This Service)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 md:py-36 px-6 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">
              About This Service
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-8 leading-tight">
              Why choose our{" "}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
                {service.title}
              </span>
              ?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">{service.about}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative aspect-[4/3] rounded-[32px] overflow-hidden shadow-2xl"
          >
            {isVideoUrl(service.heroImage) ? (
              <VideoPlayer
                url={service.heroImage}
                isBackground={true}
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                className="object-cover"
              />
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────────────── */}
      <section className="border-y border-gray-200/60 bg-white/60 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">{service.projectCount}+</p>
            <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mt-1">Projects</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">{service.clients.length}+</p>
            <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mt-1">Clients</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">{service.deliverables.length}</p>
            <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mt-1">Deliverables</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">{service.tools.length}+</p>
            <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mt-1">Tools</p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 4: WORKFLOW
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative py-28 md:py-36 bg-[#FDFBF7] overflow-hidden border-y border-gray-100">
        {/* Grid background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-50" style={{
          backgroundImage: `linear-gradient(rgba(150,160,180,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(150,160,180,0.2) 1px, transparent 1px)`,
          backgroundSize: "14px 14px",
        }} />
        {/* Soft glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none z-0" style={{ background: "radial-gradient(circle, rgba(61,139,255,.06) 0%, transparent 70%)", filter: "blur(120px)" }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">
              Our Process
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-medium text-gray-900 tracking-tight">
              How We Work
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {service.workflow.map((w, i) => (
              <motion.div
                key={w.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative p-6 rounded-[24px] bg-white border border-gray-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold mb-5 shadow-lg"
                  style={{ background: workflowGradients[i] }}
                >
                  {w.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{w.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{w.description}</p>

                {/* Connector line */}
                {i < service.workflow.length - 1 && (
                  <div className="hidden lg:block absolute top-11 -right-3 w-6 h-px bg-gray-300 z-10" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 5: DELIVERABLES
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 md:py-36 px-6 max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">
            What You Get
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 tracking-tight">
            Deliverables
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {service.deliverables.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="flex items-center gap-4 p-5 bg-white rounded-[20px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-gray-800 font-medium">{item}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 6: TOOLS WE USE
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative py-28 md:py-36 bg-[#FDFBF7] overflow-hidden border-y border-gray-100">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-50" style={{
          backgroundImage: `linear-gradient(rgba(150,160,180,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(150,160,180,0.2) 1px, transparent 1px)`,
          backgroundSize: "14px 14px",
        }} />

        <div className="relative z-10 text-center mb-16 px-6">
          <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">
            Our Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 tracking-tight">
            Tools We Use
          </h2>
        </div>

        {/* Fade left */}
        <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#FDFBF7] to-transparent z-20 pointer-events-none" />
        {/* Fade right */}
        <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#FDFBF7] to-transparent z-20 pointer-events-none" />

        <div className="relative h-[300px]" style={{ perspective: "1200px" }}>
          {allTools.map((tool, i) => (
            <ToolMarqueeItem
              key={i}
              item={tool}
              index={i}
              progress={progress}
              itemsCount={allTools.length}
            />
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 7: CLIENTS
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 md:py-36 px-6 max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">
            Who We've Worked With
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 tracking-tight">
            Our Clients
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {service.clients.map((client, i) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="px-8 py-4 bg-white rounded-full border border-gray-200 shadow-sm text-gray-700 font-medium text-lg hover:shadow-md hover:-translate-y-1 transition-all"
            >
              {client}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 8: FEATURED PROJECTS
      ══════════════════════════════════════════════════════════════════ */}
      {featuredProjects.length > 0 && (
        <section className="py-28 md:py-36 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">
                Selected Work
              </span>
              <h2 className="text-4xl md:text-6xl font-serif font-medium text-gray-900 tracking-tight">
                Featured Projects
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <WorkCard project={project} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 9: BOTTOM CTA
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-28 md:py-36 px-6 bg-gray-900 text-center">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif font-medium text-white mb-6 tracking-tight">
            Ready to start your{" "}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">
              {service.title}
            </span>{" "}
            project?
          </h2>
          <p className="text-gray-400 text-lg mb-12 leading-relaxed">
            Let's talk about your goals and create something extraordinary together.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-white text-gray-900 rounded-full px-10 py-5 text-sm font-semibold hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
            <Link
              href={`/portfolio/${slug}`}
              className="inline-flex items-center gap-3 border border-white/30 text-white rounded-full px-10 py-5 text-sm font-semibold hover:bg-white/10 transition-all"
            >
              View Portfolio <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
