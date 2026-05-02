import { Link } from "react-router-dom";
import { Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";
import { businessData } from "@/lib/business-data";

const Footer = () => {
  const { openQuoteForm } = useQuoteForm();

  return (
    <footer className="text-accent-foreground bg-accent">
      {/* CTA Banner */}
      <div className="bg-primary relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <div className="container-max px-4 py-12 md:py-16 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl md:text-3xl text-primary-foreground font-bold tracking-tight">
                Ready for a Premium Paint Upgrade?
              </h3>
              <p className="text-primary-foreground/80 text-sm mt-1">
                Fast estimates, luxury finishes, and dependable crews.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button size="lg" onClick={openQuoteForm} className="w-full gap-2 rounded-xl font-bold sm:w-auto">
                Get Free Estimate <ArrowRight className="h-5 w-5" />
              </Button>
              <a href={`tel:${businessData.phoneRaw}`}>
                <Button size="lg" className="w-full gap-2 rounded-xl font-bold sm:w-auto">
                  <Phone className="h-4 w-4 text-primary-icon" /> Call Now
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="mb-4 inline-flex rounded-2xl border border-border/60 bg-white p-3 shadow-sm">
              <img src="/ORO.png" alt="Oro Valley Painting logo" className="h-12 w-auto sm:h-14" />
            </div>
            <p className="text-accent-foreground/50 text-sm leading-relaxed">
              Oro Valley Painting provides interior/exterior painting, drywall repair, carpentry repair, fence restoration, and pressure washing in North Texas.
            </p>
            <div className="mt-4 bg-secondary/10 border border-secondary/20 rounded-xl px-4 py-3">
              <p className="text-secondary font-semibold text-sm">
                🎁 {businessData.discount}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg tracking-tight mb-4 text-accent-foreground/80 font-bold">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Services", to: "/services" },
                { label: "Locations", to: "/locations" },
                { label: "Gallery", to: "/gallery" },
                { label: "Blog", to: "/blog" },
                { label: "About", to: "/about" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="footer-link-underline text-accent-foreground/50 hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg tracking-tight mb-4 text-accent-foreground/80 font-bold">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-accent-foreground/50">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary-icon" />
                <a href={`tel:${businessData.phoneRaw}`} className="hover:text-primary transition-colors">{businessData.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary-icon" />
                <a href={`mailto:${businessData.email}`} className="hover:text-primary transition-colors">{businessData.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg tracking-tight mb-4 text-accent-foreground/80 font-bold">
              Hours
            </h4>
            <ul className="space-y-2 text-sm text-accent-foreground/50">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary-icon" />
                Monday - Saturday
              </li>
              <li className="pl-6">8:00 AM - 8:00 PM</li>
              <li className="pl-6 text-xs text-accent-foreground/30">Sunday: Upon request</li>
            </ul>
            <div className="mt-4 space-y-1 text-xs text-accent-foreground/30">
              <p>Mesquite, Dallas, Fort Worth, Frisco, Richardson</p>
              <p>Allen, McKinney, Melissa, Greenville</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-accent-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-accent-foreground/30 text-xs">
            © {new Date().getFullYear()} {businessData.brand}. All rights reserved.
          </p>
          <span className="text-accent-foreground/30 text-xs">Premium Painting · North Texas</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
