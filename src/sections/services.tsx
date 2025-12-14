"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const SERVICES = [
    {
        title: "Wedding Planning",
        desc: "Full-service planning from venue selection to honeymoon arrangements.",
        image: "/service-wedding.png",
        colSpan: "md:col-span-2"
    },
    {
        title: "Mehndi Ceremony",
        desc: "Vibrant decor and entertainment handling.",
        image: "/service-mehndi.png",
        colSpan: "md:col-span-1"
    },
    {
        title: "Haldi Decoration",
        desc: "Traditional yellow themes with floral aesthetics.",
        image: "/service-haldi.png",
        colSpan: "md:col-span-1"
    },
    {
        title: "Birthday & Private Parties",
        desc: "Elegant setups for intimate and grand celebrations.",
        image: "/service-birthday.png",
        colSpan: "md:col-span-2"
    }
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-ivory">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h3 className="text-gold text-sm font-bold uppercase tracking-widest mb-2">Our expertise</h3>
                        <h2 className="font-serif text-4xl md:text-5xl text-midnight">Crafting Your Special Moments</h2>
                    </div>
                    <div className="mt-6 md:mt-0">
                        <a href="#contact" className="text-sm font-bold uppercase tracking-widest border-b border-charcoal pb-1 hover:text-gold hover:border-gold transition-colors">
                            View All Services
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {SERVICES.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`group relative h-[400px] rounded-xl overflow-hidden cursor-pointer ${service.colSpan}`}
                        >
                            <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="font-serif text-2xl mb-2">{service.title}</h3>
                                <p className="text-white/80 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    {service.desc}
                                </p>
                                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
                                    Learn More <ArrowRight size={14} />
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
