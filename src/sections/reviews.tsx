"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";

const REVIEWS = [
    {
        name: "Pooja Tandon",
        date: "2 months ago",
        rating: 5,
        text: "Preet Weddings made our big day absolutely magical. From the decor to the food, everything was top-notch. Highly recommend their team for anyone looking for a stress-free wedding experience."
    },
    {
        name: "Yogesh Arora",
        date: "1 month ago",
        rating: 5,
        text: "Exceptional service! They handled my sister's wedding in Mohali with such professionalism. The staff was courteous and the arrangements were exactly as promised."
    },
    {
        name: "Rupinder Singh",
        date: "3 weeks ago",
        rating: 5,
        text: "Best wedding planner in Chandigarh hands down. They understood our vision perfectly and executed it within our budget. The Haldi decoration was stunning!"
    }
];

export default function Reviews() {
    return (
        <section id="reviews" className="py-24 bg-cream">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-4xl mb-4 text-midnight">What Our Families Say</h2>
                    <div className="flex items-center justify-center gap-2 text-gold">
                        <span className="font-bold text-2xl text-midnight">4.9</span>
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="currentColor" />)}
                        </div>
                        <span className="text-sm text-gray-500">(36+ Google Reviews)</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {REVIEWS.map((review, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-ivory p-8 rounded-xl shadow-sm border border-gold/10"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center text-gold-dark font-bold">
                                    {review.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-midnight text-sm">{review.name}</h4>
                                    <p className="text-xs text-gray-500">{review.date}</p>
                                </div>
                            </div>
                            <div className="flex text-gold mb-3">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                            </div>
                            <p className="text-charcoal/80 text-sm leading-relaxed">
                                &quot;{review.text}&quot;
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a href="#" className="font-bold text-sm uppercase tracking-widest text-gold hover:text-gold-dark underline underline-offset-4">
                        Read More on Google
                    </a>
                </div>
            </div>
        </section>
    );
}
