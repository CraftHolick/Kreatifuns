"use client";

import { motion } from "motion/react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { useLanguage } from "@/components/language-context";

const testimonials = [
    {
        textKey: "testimonial.1",
        image: "https://randomuser.me/api/portraits/women/32.jpg",
        name: "Sarah Wijaya",
        role: "Marketing Manager",
    },
    {
        textKey: "testimonial.2",
        image: "https://randomuser.me/api/portraits/men/41.jpg",
        name: "Rizky Pratama",
        role: "Fashion Brand Owner",
    },
    {
        textKey: "testimonial.3",
        image: "https://randomuser.me/api/portraits/women/12.jpg",
        name: "Nadya Putri",
        role: "Restaurant Founder",
    },
    {
        textKey: "testimonial.4",
        image: "https://randomuser.me/api/portraits/men/52.jpg",
        name: "Kevin Santoso",
        role: "Startup Founder",
    },
    {
        textKey: "testimonial.5",
        image: "https://randomuser.me/api/portraits/women/45.jpg",
        name: "Alya Rahma",
        role: "Beauty Business Owner",
    },
    {
        textKey: "testimonial.6",
        image: "https://randomuser.me/api/portraits/men/28.jpg",
        name: "Dimas Saputra",
        role: "Property Developer",
    },
    {
        textKey: "testimonial.7",
        image: "https://randomuser.me/api/portraits/women/58.jpg",
        name: "Jessica Tan",
        role: "E-Commerce Owner",
    },
    {
        textKey: "testimonial.8",
        image: "https://randomuser.me/api/portraits/men/66.jpg",
        name: "Fajar Nugroho",
        role: "CEO",
    },
    {
        textKey: "testimonial.9",
        image: "https://randomuser.me/api/portraits/women/25.jpg",
        name: "Michelle Ong",
        role: "Brand Manager",
    },
];

export default function ClientStories() {
    const { t } = useLanguage();

    const translatedTestimonials = testimonials.map(item => ({
        ...item,
        text: t(item.textKey)
    }));

    const firstColumn = translatedTestimonials.slice(0, 3);
    const secondColumn = translatedTestimonials.slice(3, 6);
    const thirdColumn = translatedTestimonials.slice(6, 9);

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
                    {t("home.clientStories.label")}
                </span>

                <h2 className="mt-6 text-5xl text-5xl md:text-6xl font-medium tracking-tight text-slate-900"
                    style={{ fontFamily: "'Playfair Display', serif" }}>
                    {t("home.clientStories.title")}
                </h2>

                <p className="mt-6 text-gray-500 text-sm leading-relaxed max-w-xl mx-auto">
                    {t("home.clientStories.subtitle")}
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