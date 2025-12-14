"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle, Palette, UserCheck, Clock, HeartHandshake } from "lucide-react";

const FEATURES = [
    {
        icon: Star,
        title: "4.9 Google Rating",
        desc: "Trusted by 36+ happy families across Chandigarh & India."
    },
    {
        icon: CheckCircle,
        title: "End-to-End Planning",
        desc: "Venue, catering, decor, and photography - we assist with all."
    },
    {
        icon: Palette,
        title: "Custom Themes",
        desc: "Unique decor concepts tailored to your personal style."
    },
    {
        icon: UserCheck,
        title: "Courteous Staff",
        desc: "Professional hospitality team that treats guests like royalty."
    },
    {
        icon: Clock,
        title: "Stress-Free Execution",
        desc: "We follow strict timelines so you enjoy every moment."
    },
    {
        icon: HeartHandshake,
        title: "Affordable Luxury",
        desc: "Premium experiences designed to fit your budget perfectly."
    }
];

export default function Features() {
    return (
        <section className="py-24 bg-cream">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="font-serif text-4xl text-midnight mb-4">Why Choose Preet Events?</h2>
                    <p className="text-charcoal/70">We blend creativity with precision to deliver events that are remembered for a lifetime.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {FEATURES.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-ivory p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-transparent hover:border-gold/20 group"
                        >
                            <div className="w-12 h-12 bg-champagne rounded-full flex items-center justify-center text-gold-dark mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon size={24} />
                            </div>
                            <h3 className="font-serif text-xl text-midnight mb-3">{feature.title}</h3>
                            <p className="text-sm text-charcoal/70 leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
