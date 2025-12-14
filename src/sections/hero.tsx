"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Instagram } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image with Zoom Effect */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1.0 }}
                    transition={{ duration: 10, ease: "easeOut" }}
                    className="w-full h-full relative"
                >
                    <Image
                        src="/hero.png"
                        alt="Luxury Indian Wedding Couple in Chandigarh"
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
                </motion.div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center text-ivory">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-gold font-sans text-sm md:text-base uppercase tracking-[0.2em] mb-4 font-bold">
                        Premier Event Management
                    </h2>

                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-none mb-6 text-balance">
                        Best Wedding Planner in <br className="hidden md:block" />
                        <span className="italic text-gold">Chandigarh & Mohali</span>
                    </h1>

                    <p className="font-sans text-lg md:text-xl text-ivory/90 max-w-2xl mx-auto mb-10 leading-relaxed">
                        From dream weddings to flawless celebrations — we plan, you celebrate.
                        Experience the art of luxury Indian weddings.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <a
                            href="tel:+919988933337"
                            className="flex items-center gap-2 bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full text-base font-bold uppercase tracking-widest transition-transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                        >
                            <Phone size={20} /> Call Now
                        </a>

                        <a
                            href="https://wa.me/919988933337"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-ivory border border-ivory/30 px-8 py-4 rounded-full text-base font-bold uppercase tracking-widest transition-transform hover:scale-105"
                        >
                            <MessageCircle size={20} /> WhatsApp Inquiry
                        </a>
                    </div>

                    <div className="mt-12 flex justify-center gap-6 opacity-80 hover:opacity-100 transition-opacity">
                        <a href="#" className="flex items-center gap-2 text-xs uppercase tracking-widest hover:text-gold border-b border-transparent hover:border-gold pb-1 transition-all">
                            <Instagram size={16} /> View Our Work
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
