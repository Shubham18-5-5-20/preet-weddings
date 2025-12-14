import Navbar from "@/components/layout/navbar";
import Hero from "@/sections/hero";
import About from "@/sections/about";
import Features from "@/sections/features";
import Services from "@/sections/services";
import Gallery from "@/sections/gallery";
import Reviews from "@/sections/reviews";
import Contact from "@/sections/contact";
import Footer from "@/sections/footer";

export default function Home() {
  return (
    <main className="font-sans">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Services />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
