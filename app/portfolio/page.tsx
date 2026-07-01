"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects, services } from "@/data/projects";
import { WorkCard } from "@/components/ui/work-card";
import { NavbarWork } from "@/components/ui/navbar-work";
import { CinematicFooter } from "@/components/ui/motion-footer";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-gray-900 selection:bg-blue-600 selection:text-white flex flex-col">
      <NavbarWork />
      
      <main className="flex-grow pt-24 md:pt-32 pb-24 px-6 max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <section className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 backdrop-blur-sm px-5 py-2 text-sm font-medium text-gray-600 mb-6 shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-coral" />
            Our Portfolio
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-serif font-medium tracking-tight text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
          >
            Explore Our <span className="italic text-brand-coral">Best Work</span>
          </motion.h1>

          <motion.p
            className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            A consolidated view of all our creative projects across video production, social media, branding, and UI/UX design.
          </motion.p>
        </section>

        {/* Portfolio Groups by Service */}
        <div className="flex flex-col gap-24">
          {services.map((service, index) => {
            const serviceProjects = projects.filter((p) => p.serviceSlug === service.slug);
            if (serviceProjects.length === 0) return null;

            return (
              <section key={service.slug} className="relative w-full">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                  <div>
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="text-3xl md:text-5xl font-serif font-bold text-gray-900 uppercase tracking-tight"
                    >
                      {service.title}
                    </motion.h2>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <Link
                      href={`/portfolio/${service.slug}`}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 border-gray-900 text-gray-900 text-xs font-bold tracking-widest uppercase hover:bg-gray-900 hover:text-white transition-all duration-300"
                    >
                      Portfolio Detail
                      <ArrowRight size={14} />
                    </Link>
                  </motion.div>
                </div>

                {/* Horizontal Scroll Container */}
                <div className="w-full overflow-x-auto pb-8 hide-scrollbar">
                  <div className="flex gap-6 md:gap-8 w-max">
                    {serviceProjects.map((project, pIdx) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: pIdx * 0.1 }}
                        className="w-[300px] md:w-[400px] lg:w-[450px] shrink-0"
                      >
                        <WorkCard project={project} hideViewCaseStudy={true} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <CinematicFooter hidePortfolioButton={true} />
    </div>
  );
}
