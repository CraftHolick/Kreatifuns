"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, X } from "lucide-react";
import { Project, isVideoUrl } from "@/data/projects";
import { VideoPlayer } from "@/components/ui/video-player";

interface WorkCardProps {
  project: Project;
  hideViewCaseStudy?: boolean;
}

export function WorkCard({ project, hideViewCaseStudy = false }: WorkCardProps) {
  const isVideo = isVideoUrl(project.thumbnail);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  const handleVideoClick = (e: React.MouseEvent) => {
    if (isVideo) {
      e.preventDefault();
      e.stopPropagation();
      setIsFullscreen(true);
    }
  };

  const FullscreenModal = mounted ? createPortal(
    <AnimatePresence>
      {isFullscreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-xl p-4 md:p-12"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsFullscreen(false);
          }}
        >
          <button
            className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors backdrop-blur-md z-10"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsFullscreen(false);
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
             <VideoPlayer
                url={project.thumbnail}
                controls={true}
                className="max-w-full max-h-[85vh] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10"
              />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  ) : null;

  const CardContent = (
    <motion.div
      className="group relative w-full overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-500 rounded-[28px]"
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Aspect ratio container for thumbnail */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
        {isVideo ? (
          <VideoPlayer
            url={project.thumbnail}
            isBackground={true}
            className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        
        {/* Gradient Overlay & Hover Actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        
        {!hideViewCaseStudy && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 pointer-events-none">
            {isVideo ? (
              <span className="inline-flex items-center gap-2 bg-white text-gray-900 rounded-full px-5 py-2.5 text-sm font-medium shadow-lg pointer-events-auto cursor-pointer" onClick={handleVideoClick}>
                Play Video <Play size={16} />
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 bg-white text-gray-900 rounded-full px-5 py-2.5 text-sm font-medium shadow-lg pointer-events-auto">
                View Case Study <ArrowRight size={16} />
              </span>
            )}
          </div>
        )}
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
  );

  if (hideViewCaseStudy) {
    return (
      <div className="block w-full h-full pointer-events-none">
        {CardContent}
      </div>
    );
  }

  if (isVideo) {
    return (
      <>
        <div className="block cursor-pointer" onClick={handleVideoClick}>
          {CardContent}
        </div>
        {FullscreenModal}
      </>
    );
  }

  return (
    <Link href={`/portfolio/${project.slug}`} className="block w-full h-full">
      {CardContent}
    </Link>
  );
}
