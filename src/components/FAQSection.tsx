import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "Do you provide free estimates?",
    a: "Yes. We provide free on-site estimates with clear pricing and project scope details.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Mesquite, Dallas, Fort Worth, Frisco, Richardson, Allen, McKinney, Melissa, and nearby areas.",
  },
  {
    q: "Do you handle repairs before painting?",
    a: "Yes. We offer drywall repair, drywall texture matching, wood repair, and carpentry repairs before painting.",
  },
  {
    q: "Can I book fence and pressure washing services too?",
    a: "Absolutely. We provide fence painting/repair and pressure washing as standalone or bundled services.",
  },
  {
    q: "How soon can you start?",
    a: "Start dates depend on project scope and current schedule, but we prioritize quick and reliable turnaround.",
  },
  {
    q: "How do I request a quote?",
    a: "Use the Get Free Estimate form or call us directly. We will confirm details and schedule your estimate promptly.",
  },
];

const FAQSection = () => {
  return (
    <section className="section-padding bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--primary)/0.05)_100%)]">
      <div className="container-max">
        <div className="mx-auto mb-12 max-w-6xl text-center md:mb-20 lg:max-w-7xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-block text-sm font-bold uppercase tracking-widest text-primary"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Frequently Asked <span className="text-gradient-primary">Questions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg"
          >
            Quick answers about estimates, service areas, and how we work.
          </motion.p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
