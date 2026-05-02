import { motion } from "framer-motion";
import { Sun, Shield, DollarSign, Users, Zap, Award } from "lucide-react";

const reasons = [
  {
    icon: Sun,
    title: "Meticulous Prep Standards",
    desc: "Surface preparation is the foundation of every long-lasting finish we deliver.",
  },
  {
    icon: Shield,
    title: "Trusted Workmanship",
    desc: "Our team works clean, communicates clearly, and focuses on detail in every space.",
  },
  {
    icon: DollarSign,
    title: "Transparent Estimates",
    desc: "You receive clear project scope, timing expectations, and no hidden surprises.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    desc: "We keep projects moving while protecting quality at every stage.",
  },
  {
    icon: Award,
    title: "10% Referral Reward",
    desc: "Referral and repeat clients receive exclusive discount savings.",
  },
  {
    icon: Users,
    title: "Multi-Service Crew",
    desc: "Painting, drywall, carpentry, fence work, and pressure washing under one team.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-accent relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-30" />

      <div className="container-max relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            Why Homeowners Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl text-accent-foreground mb-4 tracking-tight font-bold"
          >
            Why Choose <span className="text-gradient-primary">Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-accent-foreground/50 max-w-xl mx-auto text-lg"
          >
            Premium craftsmanship with responsive service across Mesquite and nearby areas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`glass-card rounded-2xl p-6 md:p-8 card-hover-lift ${
                i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="icon-well mb-5 h-14 w-14 rounded-2xl">
                <reason.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-xl text-accent-foreground mb-2 tracking-tight font-bold">{reason.title}</h3>
              <p className="text-accent-foreground/50 text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
