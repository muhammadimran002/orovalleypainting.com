import { motion } from "framer-motion";
import { Star, Shield, CheckCircle, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import LeadFormWidget from "@/components/LeadFormWidget";
import { businessData } from "@/lib/business-data";

const badges = [
  { icon: Shield, label: "Insured & Professional" },
  { icon: Star, label: "Premium Finish Standards" },
  { icon: CheckCircle, label: "Clear Written Estimates" },
];

const stats = [
  { value: "8:00", label: "Mon-Sat Availability", suffix: "AM-8PM" },
  { value: "10", label: "Referral Discount", suffix: "%" },
  { value: "100", label: "Commitment to Quality", suffix: "%" },
];

const HeroSection = () => {
  const { openQuoteForm } = useQuoteForm();

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src="/pexels-miguel-cuenca-67882473-21327832.jpg"
        alt="Freshly painted premium interior by Oro Valley Painting"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(150,30%,6%/0.6)] via-[hsl(150,30%,8%/0.5)] to-[hsl(145,40%,12%/0.4)]" />
      <div className="absolute inset-0 gradient-mesh opacity-30" />

      <motion.div
        className="absolute top-20 right-20 hidden h-96 w-96 rounded-full opacity-20 lg:block"
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.3), transparent 70%)" }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-40 left-10 hidden h-64 w-64 rounded-full opacity-15 lg:block"
        style={{ background: "radial-gradient(circle, hsl(var(--secondary) / 0.3), transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="relative z-10 container-max w-full px-4 py-20 md:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-4 py-1.5 text-xs font-semibold text-primary-icon backdrop-blur-sm sm:mb-8 sm:px-5 sm:py-2 sm:text-sm"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                Premium Painting Services in North Texas
              </motion.div>

              <h1 className="mb-5 font-heading text-4xl font-bold leading-[0.95] tracking-tight text-white sm:text-5xl md:mb-6 md:text-6xl lg:text-7xl">
                Luxury Interior &
                <br />
                <span className="text-gradient-primary">Exterior Painting</span>
                <br />
                Done Right
              </h1>
              <p className="mb-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg md:mb-8 md:text-xl">
                Oro Valley Painting delivers premium interior and exterior finishes, drywall repair, carpentry repairs, fence restoration, and pressure washing across Mesquite and surrounding areas.
              </p>

              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Button
                  size="lg"
                  onClick={openQuoteForm}
                  className="h-12 w-full rounded-xl px-6 text-base sm:h-auto sm:w-auto sm:px-8 sm:py-6 sm:text-lg"
                >
                  Get Free Estimate
                </Button>
                <Button size="lg" asChild className="h-12 w-full rounded-xl px-6 text-base sm:h-auto sm:w-auto sm:px-8 sm:py-6 sm:text-lg">
                  <a href={`tel:${businessData.phoneRaw}`} className="inline-flex items-center justify-center gap-2">
                    <Phone className="h-5 w-5 shrink-0 text-primary-icon" />
                    {businessData.phoneDisplay}
                  </a>
                </Button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="glass-card inline-flex items-center gap-3 rounded-xl px-4 py-2.5 sm:px-5 sm:py-3"
              >
                <span className="text-2xl">🎁</span>
                <span className="text-xs font-semibold text-white/90 sm:text-sm">Get <span className="font-bold text-secondary">10% off</span> on referrals and repeated work.</span>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="lg:col-span-5 lg:pl-2"
          >
            <div className="rounded-2xl bg-card p-3 shadow-2xl overflow-hidden sm:p-4 md:p-5">
              <LeadFormWidget />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="gradient-border glass-card mt-10 rounded-2xl p-4 sm:mt-12 sm:p-6"
        >
          <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:justify-around sm:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.15, duration: 0.5 }}
                className="text-center col-span-1"
              >
                <div className="font-heading text-2xl font-bold tracking-wide text-white sm:text-3xl md:text-4xl">
                  {stat.value}<span className="text-secondary">{stat.suffix}</span>
                </div>
                <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white/60 sm:text-xs">{stat.label}</div>
              </motion.div>
            ))}
            {badges.map(({ icon: Icon, label }) => (
              <div key={label} className="col-span-2 flex items-center justify-center gap-2 sm:col-span-1 sm:justify-start">
                <div className="icon-well h-8 w-8 shrink-0 rounded-lg">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-medium text-white/80 sm:text-xs">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute -bottom-px left-0 right-0 h-16 bg-background leading-none">
        <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="block w-full h-full" preserveAspectRatio="none">
          <path d="M0 32C240 64 480 64 720 32C960 0 1200 0 1440 32V64H0V32Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
