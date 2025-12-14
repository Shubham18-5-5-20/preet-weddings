"use client";

import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-ivory">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-2xl overflow-hidden shadow-xl border border-gold/10">
                    {/* Contact Info */}
                    <div className="p-12 flex flex-col justify-center bg-midnight text-ivory relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold rounded-full blur-[100px] opacity-20 -mr-20 -mt-20" />

                        <h2 className="font-serif text-4xl mb-8 relative z-10">Lets Plan Your <br /> <span className="text-gold italic">Dream Day</span></h2>

                        <div className="space-y-8 relative z-10">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-gold mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Visit Us</h4>
                                    <p className="text-white/70 max-w-xs">
                                        SCO-532, 1st Floor, Sector 70,<br />
                                        Sahibzada Ajit Singh Nagar, Punjab 160071
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="text-gold mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Call Us 24/7</h4>
                                    <a href="tel:09988933337" className="text-xl md:text-2xl font-serif hover:text-gold transition-colors block text-white/90">
                                        099889 33337
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="text-gold mt-1 shrink-0" />
                                <div>
                                    <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Business Hours</h4>
                                    <p className="text-white/70">
                                        Open 24 Hours<br />
                                        Available for Free Consultation
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 flex gap-4">
                            <a href="https://wa.me/919988933337" target="_blank" className="bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm transition-colors text-center flex-1 md:flex-none">
                                WhatsApp Now
                            </a>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[400px] md:h-auto w-full bg-gray-200">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.354794264627!2d76.7076083762696!3d30.70838997459604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fee8c39371071%3A0xe54992569424754a!2sPreet%20Weddings%20%26%20Events!5e0!3m2!1sen!2sin!4v1715690000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale hover:grayscale-0 transition-all duration-500"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
