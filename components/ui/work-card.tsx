"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Project } from "@/data/projects";

interface WorkCardProps {
  project: Project;
}

export function WorkCard({ project }: WorkCardProps) {
  return (
    <Link href={`/portfolio/${project.slug}`} className="block">
      <motion.div
        className="group relative w-full overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-500 rounded-[28px]"
        whileHover={{ y: -8, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Aspect ratio container for thumbnail */}
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Gradient Overlay & Hover Actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
            <span className="inline-flex items-center gap-2 bg-white text-gray-900 rounded-full px-5 py-2.5 text-sm font-medium shadow-lg">
              View Case Study <ArrowRight size={16} />
            </span>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-6 md:p-8 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-gray-500">
            <span>{project.client}</span>
            <span className="text-blue-600">{project.category}</span>
          </div>
          <h3 className="text-xl md:text-2xl font-serif font-medium text-gray-900 line-clamp-2">
            {project.title}
          </h3>
        </div>
      </motion.div>
    </Link>
  );
}
