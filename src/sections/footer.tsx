export default function Footer() {
    return (
        <footer className="bg-charcoal text-ivory/60 py-12 border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="md:col-span-2">
                        <h2 className="font-serif text-2xl text-ivory mb-4">Preet Weddings & Events</h2>
                        <p className="max-w-sm mb-6 text-sm">
                            Creating timeless memories in Chandigarh, Mohali, and beyond. Your trusted partner for luxury weddings and events.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-gold transition-colors">Instagram</a>
                            <a href="#" className="hover:text-gold transition-colors">Facebook</a>
                            <a href="#" className="hover:text-gold transition-colors">Pinterest</a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold uppercase tracking-widest text-xs text-gold mb-4">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white">Wedding Planning</a></li>
                            <li><a href="#" className="hover:text-white">Wedding Decoration</a></li>
                            <li><a href="#" className="hover:text-white">Mehndi & Haldi</a></li>
                            <li><a href="#" className="hover:text-white">Birthday Parties</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold uppercase tracking-widest text-xs text-gold mb-4">Areas Served</h4>
                        <ul className="space-y-2 text-sm">
                            <li>Chandigarh</li>
                            <li>Mohali</li>
                            <li>Panchkula</li>
                            <li>Zirakpur</li>
                            <li>All North India</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
                    <p>&copy; {new Date().getFullYear()} Preet Weddings & Events. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Designed for Trust & Luxury.</p>
                </div>
            </div>
        </footer>
    );
}
