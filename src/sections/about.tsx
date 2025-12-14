"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="py-24 bg-ivory">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Image Split */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 relative h-[600px] rounded-lg overflow-hidden"
                    >
                        <Image
                            src="/hero.png" // Reusing hero image or generate another "intro" one
                            alt="Preet Weddings Team Planning Event"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-6 rounded-sm shadow-xl border-l-4 border-gold">
                            <p className="font-serif text-2xl italic text-midnight mb-2">"We don't just plan events, we curate memories."</p>
                            <p className="font-sans text-xs uppercase tracking-widest text-gold text-right">- Preet Weddings</p>
                        </div>
                    </motion.div>

                    {/* Content Split */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2"
                    >
                        <h3 className="text-gold text-sm font-bold uppercase tracking-widest mb-4">Who We Are</h3>
                        <h2 className="font-serif text-4xl md:text-5xl text-midnight mb-8 leading-tight">
                            Your One-Stop Solution for <br /> <span className="italic text-gold-dark">Dream Celebrations</span>
                        </h2>

                        <div className="space-y-6 text-charcoal/80 text-lg leading-relaxed">
                            <p>
                                Welcome to <strong>Preet Weddings & Events</strong>. Based in the heart of Chandigarh & Mohali, we are a team of passionate planners dedicated to transforming your vision into a flawless reality.
                            </p>
                            <p>
                                Whether it&apos;s a royal destination wedding or an intimate birthday celebration, we handle every detail—from venue selection and decor to guest hospitality—so you can simply <em>be a guest at your own event</em>.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-8 mt-12 py-8 border-y border-gold/20">
                            <div>
                                <span className="block text-4xl font-serif text-midnight mb-1">10+</span>
                                <span className="text-sm uppercase tracking-wide text-gray-500">Years Experience</span>
                            </div>
                            <div>
                                <span className="block text-4xl font-serif text-midnight mb-1">24/7</span>
                                <span className="text-sm uppercase tracking-wide text-gray-500">Support Availability</span>
                            </div>
                        </div>

                        <div className="mt-10">
                            <button className="text-midnight border-b-2 border-gold pb-1 font-bold text-sm uppercase tracking-widest hover:text-gold transition-colors">
                                Read Our Story
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
