import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryEmbed from "@/components/GalleryEmbed";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";

const Gallery = () => {
  const { openQuoteForm } = useQuoteForm();

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <section className="relative overflow-hidden py-24">
          <img src="/pexels-miguel-cuenca-67882473-21327832.jpg" alt="Gallery hero background" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 flex items-center justify-center text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-4 tracking-wide font-bold">
                Our Gallery
              </h1>
              <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
                Browse recent photo and video projects from our completed painting and repair work.
              </p>
            </motion.div>
          </div>
        </section>
        <GalleryEmbed />
        <section className="pb-20 text-center">
          <Button size="lg" onClick={openQuoteForm}>Get Free Estimate</Button>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
