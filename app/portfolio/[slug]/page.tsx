"use client";

import { notFound } from "next/navigation";
import { use, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { projects, services, isVideoUrl } from "@/data/projects";
import { WorkCard } from "@/components/ui/work-card";
import { VideoPlayer } from "@/components/ui/video-player";

type Props = {
  params: Promise<{ slug: string }>;
};

// ═══════════════════════════════════════════════════════════════════════
// SERVICE PORTFOLIO LISTING VIEW
// Like Creativera's "VIDEO PRODUCTION Portfolio" page
// ═══════════════════════════════════════════════════════════════════════

function ServicePortfolioView({ serviceSlug }: { serviceSlug: string }) {
  const service = services.find((s) => s.slug === serviceSlug)!;
  const serviceProjects = projects.filter((p) => p.serviceSlug === serviceSlug);

  // Get unique categories within this service
  const categories = ["All Projects", ...Array.from(new Set(serviceProjects.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? serviceProjects
      : serviceProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="w-full">

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative pt-8 pb-20 md:pt-12 md:pb-28 overflow-hidden">
        {/* Subtle grid bg */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(ellipse 80% 70% at center, black 20%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at center, black 20%, transparent 100%)",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-12 group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Our Work
            </Link>
          </motion.div>

          {/* Title block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-serif font-bold tracking-tight text-gray-900 leading-[0.95] uppercase mb-3">
              {service.title}
            </h1>
            <p className="text-2xl md:text-3xl font-serif text-gray-400 mb-10">Portfolio</p>
          </motion.div>

          {/* Filter pills */}
          <motion.div
            className="flex flex-wrap gap-3 mb-12"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 border ${
                  activeCategory === cat
                    ? "bg-gray-900 text-white border-gray-900 shadow-md"
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:bg-gray-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Description */}
          <motion.div
            className="border-t border-gray-200 pt-10 mb-0 max-w-3xl"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <span className="text-sm font-bold tracking-widest text-gray-400 uppercase block mb-4">
              01. {activeCategory}
            </span>
            <p className="text-lg text-gray-600 leading-relaxed">
              {service.about}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Project Grid ──────────────────────────────────────────────── */}
      <section className="px-6 md:px-8 max-w-[1400px] mx-auto pb-32">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <WorkCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No projects in this category yet.</p>
          </div>
        )}
      </section>

      {/* ── CTA: Explore Service ──────────────────────────────────────── */}
      <section className="px-6 md:px-8 max-w-[1400px] mx-auto pb-32">
        <Link href={`/services/${service.slug}`} className="block group">
          <motion.div
            className="bg-gray-900 text-white rounded-[32px] p-12 md:p-20 flex flex-col items-center text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-bold tracking-widest text-white/50 uppercase mb-6 z-10">
              Learn More
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-medium z-10 transition-transform duration-500 group-hover:scale-105 mb-4">
              Explore our {service.title} Service
            </h2>
            <p className="text-white/50 text-lg max-w-xl z-10 mb-6">
              Discover our process, deliverables, tools, and everything you need to know.
            </p>
            <div className="flex items-center gap-2 text-white/70 text-sm font-semibold z-10 group-hover:text-white transition-colors">
              View Service Details
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </div>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0">
              {isVideoUrl(service.heroImage) ? (
                <VideoPlayer url={service.heroImage} isBackground={true} className="w-full h-full opacity-15" />
              ) : (
                <Image src={service.heroImage} alt="" fill className="object-cover opacity-15" />
              )}
              <div className="absolute inset-0 bg-blue-600/40" />
            </div>
          </motion.div>
        </Link>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// PROJECT CASE STUDY VIEW
// ═══════════════════════════════════════════════════════════════════════

function ProjectCaseStudyView({ projectSlug }: { projectSlug: string }) {
  const projectIndex = projects.findIndex((p) => p.slug === projectSlug);
  const project = projects[projectIndex];

  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && fullscreenImage) {
        setFullscreenImage(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [fullscreenImage]);

  // Find next project — same service first, then wrap around
  let nextProject = projects.find(
    (p, i) => p.serviceSlug === project.serviceSlug && i > projectIndex
  );
  if (!nextProject) {
    nextProject = projects[(projectIndex + 1) % projects.length];
  }

  return (
    <article className="w-full pb-32">
      {mounted && createPortal(
        <AnimatePresence>
          {fullscreenImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-xl p-4 md:p-12"
              onClick={() => setFullscreenImage(null)}
            >
              <button
                className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors backdrop-blur-md z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  setFullscreenImage(null);
                }}
              >
                <X size={24} />
              </button>
              
              <motion.div 
                 initial={{ scale: 0.9, opacity: 0, y: 20 }}
                 animate={{ scale: 1, opacity: 1, y: 0 }}
                 exit={{ scale: 0.9, opacity: 0, y: 20 }}
                 transition={{ type: "spring", stiffness: 300, damping: 25 }}
                 className="relative w-full h-full flex items-center justify-center"
                 onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={fullscreenImage}
                  alt="Fullscreen"
                  className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ── Project Hero ──────────────────────────────────────────────── */}
      <section className="px-6 md:px-8 max-w-[1400px] mx-auto mb-16 md:mb-24">
        <div className="mb-12 max-w-4xl">
          <Link
            href={`/portfolio/${project.serviceSlug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors mb-8 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to {project.service} Portfolio
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-xs font-bold tracking-widest text-blue-600 uppercase mb-4">
              {project.category} · {project.year}
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-medium text-gray-900 tracking-tight leading-[1.05] mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-gray-500 font-medium">
              Client: {project.client}
            </p>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[32px] overflow-hidden bg-gray-100 shadow-2xl mb-16"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {isVideoUrl(project.hero) ? (
            <VideoPlayer url={project.hero} isBackground={true} className="w-full h-full" />
          ) : (
            <Image src={project.hero} alt={project.title} fill className="object-cover" priority />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </motion.div>

        {/* Metadata Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-b border-gray-200 py-8">
          <div>
            <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Client</h4>
            <p className="text-lg font-medium text-gray-900">{project.client}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Service</h4>
            <p className="text-lg font-medium text-gray-900">{project.service}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Year</h4>
            <p className="text-lg font-medium text-gray-900">{project.year}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">Category</h4>
            <p className="text-lg font-medium text-gray-900">{project.category}</p>
          </div>
        </div>
      </section>

      {/* ── Case Study Content ────────────────────────────────────────── */}
      <section className="px-6 md:px-8 max-w-4xl mx-auto space-y-24 mb-32">

        {/* Overview */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">Overview</span>
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-gray-900 mb-6">About the Project</h2>
          <p className="text-xl text-gray-600 leading-relaxed">{project.description}</p>
        </motion.div>

        {/* Challenge + Solution */}
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="p-8 bg-white rounded-[28px] border border-gray-100 shadow-lg">
            <span className="text-xs font-bold tracking-widest text-orange-500 uppercase mb-3 block">The Challenge</span>
            <h3 className="text-2xl font-serif font-medium text-gray-900 mb-4">What we faced</h3>
            <p className="text-gray-600 leading-relaxed">{project.challenge}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="p-8 bg-gray-900 rounded-[28px] shadow-xl">
            <span className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-3 block">The Solution</span>
            <h3 className="text-2xl font-serif font-medium text-white mb-4">How we solved it</h3>
            <p className="text-gray-400 leading-relaxed">{project.solution}</p>
          </motion.div>
        </div>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">Creative Process</span>
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-gray-900 mb-10">Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((img, i) => (
                <motion.div
                  key={i}
                  className={`relative rounded-[24px] overflow-hidden bg-gray-100 shadow-lg cursor-pointer ${i === 0 && project.gallery.length % 2 !== 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-square md:aspect-[4/3]"}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setFullscreenImage(img)}
                >
                  <Image src={img} alt={`${project.title} — image ${i + 1}`} fill className="object-cover transition-transform duration-700 hover:scale-105" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Video */}
        {project.video && (
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">Video</span>
            <h2 className="text-3xl font-serif font-medium text-gray-900 mb-8">Watch the Work</h2>
            <div className="relative w-full aspect-video rounded-[28px] overflow-hidden shadow-2xl bg-black">
              <VideoPlayer url={project.video} controls={true} className="w-full h-full" />
            </div>
          </motion.div>
        )}

        {/* Results */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="text-xs font-bold tracking-widest text-blue-600 uppercase mb-4 block">Outcome</span>
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-gray-900 mb-8">Results</h2>
          <div className="p-10 md:p-14 rounded-[28px] relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)" }}>
            <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 30% 50%, #6366f1 0%, transparent 60%)" }} />
            <p className="relative z-10 text-2xl md:text-3xl font-serif font-medium text-white leading-relaxed">
              &ldquo;{project.results}&rdquo;
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── Next Project ──────────────────────────────────────────────── */}
      {nextProject && (
        <section className="px-6 md:px-8 max-w-[1400px] mx-auto">
          <Link href={`/portfolio/${nextProject.slug}`} className="block group">
            <motion.div
              className="bg-gray-900 text-white rounded-[32px] p-12 md:p-24 flex flex-col items-center text-center relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-sm font-bold tracking-widest text-white/50 uppercase mb-6 z-10">Next Project</span>
              <h2 className="text-4xl md:text-6xl font-serif font-medium z-10 transition-transform duration-500 group-hover:scale-105">{nextProject.title}</h2>
              <div className="mt-8 flex items-center gap-2 text-white/60 text-sm font-medium z-10">
                View Case Study <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0">
                {isVideoUrl(nextProject.thumbnail) ? (
                  <VideoPlayer url={nextProject.thumbnail} isBackground={true} className="w-full h-full opacity-20 mix-blend-overlay" />
                ) : (
                  <Image src={nextProject.thumbnail} alt="" fill className="object-cover opacity-20 mix-blend-overlay" />
                )}
                <div className="absolute inset-0 bg-blue-600/60" />
              </div>
            </motion.div>
          </Link>
        </section>
      )}
    </article>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// PAGE COMPONENT — Decides which view to render
// ═══════════════════════════════════════════════════════════════════════

export default function PortfolioSlugPage({ params }: Props) {
  const { slug } = use(params);

  // Is this a service slug? → Show portfolio listing
  const isService = services.some((s) => s.slug === slug);
  if (isService) {
    return <ServicePortfolioView serviceSlug={slug} />;
  }

  // Is this a project slug? → Show case study
  const isProject = projects.some((p) => p.slug === slug);
  if (isProject) {
    return <ProjectCaseStudyView projectSlug={slug} />;
  }

  notFound();
}
