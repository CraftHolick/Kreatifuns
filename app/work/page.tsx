"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, projects, isVideoUrl } from "@/data/projects";
import { VideoPlayer } from "@/components/ui/video-player";
import { useLanguage } from "@/components/language-context";

// Accent colors per service index
const accents = [
  "from-orange-500 to-pink-500",
  "from-pink-500 to-purple-500",
  "from-purple-500 to-indigo-500",
  "from-indigo-500 to-teal-400",
  "from-teal-400 to-orange-400",
];

export default function OurWorkPage() {
  const { t } = useLanguage();
  return (
    <div className="w-full">

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="pt-8 pb-16 md:pt-12 md:pb-24 px-6 max-w-5xl mx-auto text-center">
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
          {t('work.hero.title1')}{" "}
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-indigo-500">
            {t('work.hero.title2')}
          </span>
        </motion.h1>

        <motion.p
          className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          {t('work.hero.subtitle')}
        </motion.p>
      </section>

      {/* ── Service Sections (Creativera Layout) ───────────────────────── */}
      <section className="pb-32">
        {services.map((service, index) => {
          // Get projects for this service (max 4 shown)
          const serviceProjects = projects
            .filter((p) => p.serviceSlug === service.slug)
            .slice(0, 4);

          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="relative mb-0"
            >
              {/* Full-width section */}
              <div className={`relative w-full min-h-[520px] md:min-h-[600px] flex items-center ${isEven ? '' : ''}`}>

                {/* Portfolio cards — takes ~70% on desktop */}
                <div className={`hidden md:block absolute top-0 bottom-0 w-[65%] lg:w-[70%] ${isEven ? 'right-0' : 'left-0'}`}>
                  <div className="relative w-full h-full grid grid-cols-2 lg:grid-cols-4 gap-0">
                    {serviceProjects.map((project, pIdx) => (
                      <Link
                        key={`${project.id}-${pIdx}`}
                        href={`/portfolio/${project.slug}`}
                        className="group relative block overflow-hidden"
                      >
                        {/* Image or Video */}
                        <div className="relative w-full h-full min-h-[520px] md:min-h-[600px]">
                          {isVideoUrl(project.thumbnail) ? (
                            <VideoPlayer
                              url={project.thumbnail}
                              isBackground={true}
                              className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <Image
                              src={project.thumbnail}
                              alt={project.title}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 768px) 50vw, 25vw"
                            />
                          )}

                          {/* Dark overlay */}
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-500" />

                          {/* Content overlay at bottom */}
                          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                            <h4 className="text-base font-semibold leading-tight mb-1">
                              {project.client}
                            </h4>
                            <p className="text-xs text-white/60 font-medium uppercase tracking-wider">
                              Project: {project.title}
                            </p>
                          </div>

                          {/* Hover arrow */}
                          <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <ArrowRight size={14} className="text-white" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Service info panel — left or right depending on index */}
                <div
                  className={`relative z-10 w-full md:w-[35%] lg:w-[30%] ${
                    isEven ? 'md:pr-8 lg:pr-12' : 'md:ml-auto md:pl-8 lg:pl-12'
                  }`}
                >
                  <div className="bg-[#FDFBF7] md:bg-transparent px-6 md:px-8 lg:px-12 py-16 md:py-20">
                    {/* Step number */}
                    <motion.span
                      className={`text-sm font-bold tracking-widest uppercase block mb-4 text-transparent bg-clip-text bg-gradient-to-r ${accents[index]}`}
                      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                    >
                      {(index + 1).toString().padStart(2, "0")}.
                    </motion.span>

                    {/* Title */}
                    <Link href={`/services/${service.slug}`} className="group/title">
                      <motion.h2
                        className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-5 leading-[1.1] uppercase tracking-tight group-hover/title:text-blue-700 transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                      >
                        {service.title}
                      </motion.h2>
                    </Link>

                    {/* Description */}
                    <motion.p
                      className="text-gray-600 text-sm md:text-base leading-relaxed mb-8 max-w-xs"
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.15 }}
                    >
                      {service.shortDescription}
                    </motion.p>

                    {/* Clients list */}
                    <motion.div
                      className="mb-6"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <span className="text-xs font-bold tracking-widest text-gray-400 uppercase block mb-2">{t('work.clients')}</span>
                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                        {service.clients.map((client) => (
                          <span key={client} className="text-sm text-gray-700 font-medium">{client}</span>
                        ))}
                      </div>
                    </motion.div>

                    {/* Projects count */}
                    <motion.p
                      className="text-sm text-gray-500 font-medium mb-8"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.25 }}
                    >
                      {service.projectCount}+ {t('work.projects')}
                    </motion.p>

                    {/* ALL PORTFOLIO button */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 border-gray-900 text-gray-900 text-xs font-bold tracking-widest uppercase hover:bg-gray-900 hover:text-white transition-all duration-300"
                      >
                        {t('work.allPortfolio')}
                        <ArrowRight size={14} />
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Mobile: portfolio grid under service info */}
                <div className="md:hidden px-4 pb-6">
                  <div className="grid grid-cols-2 gap-3 rounded-[20px] overflow-hidden">
                    {serviceProjects.slice(0, 4).map((project, pIdx) => (
                      <Link
                        key={`${project.id}-${pIdx}`}
                        href={`/portfolio/${project.slug}`}
                        className="group relative block aspect-[3/4] rounded-[16px] overflow-hidden"
                      >
                        {isVideoUrl(project.thumbnail) ? (
                          <VideoPlayer
                            url={project.thumbnail}
                            isBackground={true}
                            className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <Image
                            src={project.thumbnail}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="50vw"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <p className="text-sm font-semibold">{project.client}</p>
                          <p className="text-[10px] text-white/60 uppercase tracking-wider">{project.title}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Divider */}
              {index < services.length - 1 && (
                <div className="w-full border-t border-gray-200/60" />
              )}
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
