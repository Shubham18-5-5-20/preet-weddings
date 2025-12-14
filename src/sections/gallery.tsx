"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Using existing images for now to simulate a gallery
const GALLERY_IMAGES = [
    "/hero.png",
    "/service-wedding.png",
    "/service-haldi.png",
    "/service-mehndi.png",
    "/service-birthday.png",
    "/hero.png", // Duplicate for layout
];

export default function Gallery() {
    return (
        <section id="gallery" className="py-24 bg-midnight text-ivory">
            <div className="container mx-auto px-4 text-center mb-16">
                <h2 className="font-serif text-4xl md:text-5xl mb-4">Our Latest Masterpieces</h2>
                <p className="text-white/60 max-w-2xl mx-auto">Peek into our recent weddings and events. Every detail tells a story.</p>
            </div>

            {/* Masonry-ish Grid */}
            <div className="container mx-auto px-4">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {GALLERY_IMAGES.map((src, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative break-inside-avoid rounded-lg overflow-hidden group"
                        >
                            <Image
                                src={src}
                                alt="Gallery Image"
                                width={500}
                                height={idx % 2 === 0 ? 600 : 400} // Fake varied height
                                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white border border-white px-6 py-2 rounded-full uppercase text-xs tracking-widest backdrop-blur-sm">
                                    View Event
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button className="bg-gold hover:bg-gold-dark text-white px-10 py-3 rounded-full font-bold uppercase tracking-widest transition-colors">
                        Load More on Instagram
                    </button>
                </div>
            </div>
        </section>
    );
}
