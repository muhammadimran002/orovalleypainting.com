import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { locations } from "@/lib/locations-data";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import LocationMap from "@/components/LocationMap";

const mainLocation = locations[0];

const Locations = () => {
  const { openQuoteForm } = useQuoteForm();

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <section className="relative overflow-hidden py-24">
          <img
            src="/pexels-miguel-cuenca-67882473-21327832.jpg"
            alt="Locations hero background"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 flex items-center justify-center px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="mb-4 font-heading text-5xl font-bold tracking-wide text-white md:text-6xl lg:text-7xl">
                Our Service Area
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-white/80 md:text-xl">
                Professional service coverage across Mesquite and surrounding North Texas communities.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-max">
            {/* Interactive Map */}
            <div className="max-w-6xl mx-auto mb-16">
              <LocationMap />
            </div>

            <div className="mb-12">
              <h2 className="font-heading text-3xl text-foreground mb-8 tracking-wide font-bold text-center">
                Areas We Serve
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
                  {locations.map((city, i) => (
                    <motion.div
                      key={city.slug}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.4 }}
                    >
                      <div className="bg-card rounded-xl border border-border p-6 text-center card-hover-lift h-full flex flex-col justify-center">
                        <div className="icon-well mx-auto mb-2 h-10 w-10 rounded-full">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <h3 className="font-heading text-lg text-foreground font-bold">{city.name}</h3>
                        <p className="text-muted-foreground text-xs mt-1 mb-4">{city.region}, {city.state}</p>
                        <Button asChild variant="outline" size="sm" className="mx-auto">
                          <Link to={`/locations/${city.slug}`}>Learn More</Link>
                        </Button>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>

            {/* Main location detail card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto bento-card mb-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="icon-well h-10 w-10 rounded-full">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-foreground font-bold">{mainLocation.name}</h3>
                  <p className="text-muted-foreground text-xs">{mainLocation.state} · {mainLocation.cities.length} areas served</p>
                </div>
              </div>
              {mainLocation.content.map((p, i) => (
                <p key={i} className="text-foreground/80 leading-relaxed text-sm mb-3">{p}</p>
              ))}
            </motion.div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button size="lg" onClick={openQuoteForm} className="gap-2">
                Get Free Estimate <ArrowRight className="h-5 w-5" />
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/locations">View All Locations</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Locations;
