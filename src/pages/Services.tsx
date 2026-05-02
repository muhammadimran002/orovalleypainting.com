import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services } from "@/lib/services-data";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { useState } from "react";

const Services = () => {
  const { openQuoteForm } = useQuoteForm();
  const [showAll, setShowAll] = useState(false);
  const visibleServices = showAll ? services : services.slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <section className="relative h-[36vh] min-h-[280px] overflow-hidden sm:h-[40vh] md:h-[50vh]">
          <img src="/pexels-miguel-cuenca-67882473-21327832.jpg" alt="Our services" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 flex items-center justify-center h-full text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="mb-3 font-heading text-4xl font-bold tracking-wide text-white sm:text-5xl md:text-6xl">
                Our Services
              </h1>
              <p className="mx-auto max-w-2xl text-sm text-white/80 sm:text-base">
                Premium residential painting, repairs, and prep services tailored for North Texas homes.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-max">
            <div className="flex justify-center">
              <div className="grid w-full max-w-6xl grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleServices.map((s, i) => (
                  <motion.div
                    key={s.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="w-full flex"
                  >
                    <div className="group relative flex min-h-[430px] w-full flex-col overflow-hidden rounded-2xl border border-border bg-card card-hover-lift sm:min-h-[450px] lg:min-h-[460px]">
                      <Link to={`/services/${s.slug}`} className="relative aspect-[4/3] w-full block overflow-hidden">
                        <img
                          src={s.image}
                          alt={s.title}
                          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 overlay-gradient" />
                        <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
                          <h2 className="font-heading text-2xl text-white mb-1 tracking-wide font-bold">
                            {s.title}
                          </h2>
                          <p className="text-white/80 text-sm mb-3">{s.subtitle}</p>
                        </div>
                      </Link>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <h3 className="mb-2 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">{s.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{s.subtitle}</p>
                        <Link to={`/services/${s.slug}`} className="mt-auto">
                          <Button variant="outline" className="w-full gap-2 rounded-xl border-secondary/40 text-foreground hover:bg-secondary hover:text-secondary-foreground hover:border-secondary font-semibold">
                            Learn More <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-4">
              {!showAll && services.length > 6 && (
                <Button size="lg" variant="outline" onClick={() => setShowAll(true)} className="w-full gap-2 sm:w-auto">
                  View All Services <ArrowRight className="h-5 w-5" />
                </Button>
              )}
              <Button size="lg" onClick={openQuoteForm} className="w-full gap-2 sm:w-auto">
                Get Free Estimate <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
