import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { services } from "@/lib/services-data";
import { ArrowRight, Sun, Building2, Battery, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { useState } from "react";

const serviceIcons = [Sun, Building2, Battery, Home];

const ServicesSection = () => {
  const { openQuoteForm } = useQuoteForm();
  const [showAll, setShowAll] = useState(false);
  const visibleServices = showAll ? services : services.slice(0, 6);

  return (
    <section id="services" className="relative -mt-px section-padding bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--primary)/0.06)_100%)]">
      <div className="container-max">
        <div className="mb-12 text-center md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Our <span className="text-gradient-primary">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg"
          >
            High-quality painting and repair services tailored to your property.
          </motion.p>
        </div>

        <div className="flex justify-center">
          <div className="grid w-full max-w-6xl grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {visibleServices.map((service, i) => {
              const Icon = serviceIcons[i] || Sun;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="w-full flex"
                >
                  <div className="group relative flex min-h-[430px] w-full flex-col overflow-hidden rounded-2xl border border-border bg-card card-hover-lift sm:min-h-[450px] lg:min-h-[460px]">
                    <Link to={`/services/${service.slug}`} className="relative block w-full overflow-hidden aspect-[4/3]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 overlay-gradient" />

                      <div className="absolute left-3 top-3 z-10 sm:left-4 sm:top-4">
                        <div className="icon-well h-11 w-11 rounded-xl backdrop-blur-sm">
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>

                      <div className="absolute right-3 top-3 z-10 sm:right-4 sm:top-4">
                        <span className="inline-block rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground sm:px-3 sm:py-1.5 sm:text-xs">
                          {service.price}
                        </span>
                      </div>

                      <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
                        <h3 className="font-heading text-2xl text-white mb-1 tracking-tight font-bold">
                          {service.title}
                        </h3>
                        <p className="text-white/70 text-sm">{service.subtitle}</p>
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="mb-2 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">{service.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{service.subtitle}</p>
                      <Link to={`/services/${service.slug}`} className="mt-auto">
                        <Button variant="outline" className="w-full gap-2 rounded-xl border-secondary/40 text-foreground hover:bg-secondary hover:text-secondary-foreground hover:border-secondary font-semibold">
                          Learn More <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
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
  );
};

export default ServicesSection;
