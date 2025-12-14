"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Instagram, MessageCircle, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#" },
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Gallery", href: "#gallery" },
        { name: "Reviews", href: "#reviews" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={clsx(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                    isScrolled
                        ? "bg-ivory/80 backdrop-blur-md py-4 shadow-sm border-gold/10"
                        : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-4 flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="relative z-50">
                        <h1 className={clsx("font-serif text-2xl md:text-3xl font-bold tracking-tight transition-colors", isScrolled ? "text-charcoal" : "text-charcoal md:text-ivory")}>
                            Preet <span className="text-gold">Weddings</span>
                        </h1>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <div className="flex space-x-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={clsx(
                                        "text-sm font-medium tracking-wide hover:text-gold transition-colors",
                                        isScrolled ? "text-charcoal" : "text-ivory"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        {/* CTA Actions */}
                        <div className="flex items-center space-x-3 pl-6 border-l border-gold/30">
                            <a
                                href="tel:+919988933337"
                                className="flex items-center gap-2 bg-gold hover:bg-gold-dark text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:scale-105"
                            >
                                <Phone size={14} />
                                <span>Call Now</span>
                            </a>
                            <a
                                href="https://wa.me/919988933337"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 bg-green-500 text-white rounded-full hover:scale-110 transition-transform"
                            >
                                <MessageCircle size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden z-50 p-2 text-charcoal bg-ivory rounded-full"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Overlay Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "-100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-100%" }}
                        transition={{ type: "tween", duration: 0.4 }}
                        className="fixed inset-0 z-40 bg-ivory flex flex-col justify-center items-center md:hidden"
                    >
                        <div className="flex flex-col space-y-6 text-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="font-serif text-3xl text-charcoal hover:text-gold"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className="mt-12 flex flex-col items-center space-y-4">
                            <a href="tel:+919988933337" className="flex items-center gap-2 bg-gold text-white px-8 py-3 rounded-full text-lg font-bold">
                                <Phone size={20} /> Call Now
                            </a>
                            <div className="flex space-x-6 text-charcoal">
                                <a href="https://wa.me/919988933337" target="_blank"><MessageCircle size={32} /></a>
                                <a href="#"><Instagram size={32} /></a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
