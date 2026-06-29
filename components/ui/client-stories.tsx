"use client";

import { motion } from "motion/react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";

const testimonials = [
    {
        text: "Kreatifuns membantu kami meningkatkan engagement Instagram lebih dari 3x dalam waktu 4 bulan.",
        image: "https://randomuser.me/api/portraits/women/32.jpg",
        name: "Sarah Wijaya",
        role: "Marketing Manager",
    },
    {
        text: "Brand identity baru yang dibuat tim Kreatifuns membuat bisnis kami terlihat jauh lebih premium.",
        image: "https://randomuser.me/api/portraits/men/41.jpg",
        name: "Rizky Pratama",
        role: "Fashion Brand Owner",
    },
    {
        text: "Konten video dan fotografi mereka benar-benar meningkatkan kualitas campaign kami.",
        image: "https://randomuser.me/api/portraits/women/12.jpg",
        name: "Nadya Putri",
        role: "Restaurant Founder",
    },
    {
        text: "Tim yang responsif dan kreatif. Semua kebutuhan social media kami ditangani dengan sangat baik.",
        image: "https://randomuser.me/api/portraits/men/52.jpg",
        name: "Kevin Santoso",
        role: "Startup Founder",
    },
    {
        text: "Hasil desain feed Instagram lebih profesional dan konsisten dengan identitas brand kami.",
        image: "https://randomuser.me/api/portraits/women/45.jpg",
        name: "Alya Rahma",
        role: "Beauty Business Owner",
    },
    {
        text: "Campaign yang mereka buat membantu kami mendapatkan lebih banyak leads berkualitas.",
        image: "https://randomuser.me/api/portraits/men/28.jpg",
        name: "Dimas Saputra",
        role: "Property Developer",
    },
    {
        text: "Mulai dari branding hingga konten harian, semuanya dieksekusi dengan sangat baik.",
        image: "https://randomuser.me/api/portraits/women/58.jpg",
        name: "Jessica Tan",
        role: "E-Commerce Owner",
    },
    {
        text: "Kreatifuns benar-benar memahami cara membangun brand yang mudah diingat.",
        image: "https://randomuser.me/api/portraits/men/66.jpg",
        name: "Fajar Nugroho",
        role: "CEO",
    },
    {
        text: "Kami melihat peningkatan awareness yang signifikan setelah bekerja sama dengan mereka.",
        image: "https://randomuser.me/api/portraits/women/25.jpg",
        name: "Michelle Ong",
        role: "Brand Manager",
    },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function ClientStories() {
    return (<section className="relative py-32 bg-white"> <div className="container mx-auto px-6">


        <div className="p-8 rounded-[28px]
  border border-white/10
  bg-white
border border-gray-200
shadow-xl
  backdrop-blur-xl
  text-gray-900
  shadow-2xl"
        >
            <div className="text-center">
                <span className="text-sm uppercase tracking-[0.3em] text-gray-400 font-light">
                    Client Stories
                </span>

                <h2 className="mt-6 text-5xl text-5xl md:text-6xl font-medium tracking-tight text-slate-900"
                    style={{ fontFamily: "'Playfair Display', serif" }}>
                    Brands We've Helped Grow
                </h2>

                <p className="mt-6 text-gray-500 text-sm leading-relaxed max-w-xl mx-auto">
                    Real stories from businesses that partnered with Kreatifuns
                    to build stronger brands and grow their digital presence.
                </p>
            </div>
        </div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[700px] overflow-hidden">
            <TestimonialsColumn testimonials={firstColumn} duration={15} />
            <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={18} />
            <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={20} />
        </div>

    </div>
    </section>


    );
}