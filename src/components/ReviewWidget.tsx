import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { embedUrlWithButtonColor } from "@/lib/embed-urls";

const WIDGET_SRC_BASE =
  "https://reputationhub.site/reputation/widgets/review_widget/xHUm5m6Dd0NmYfuQatp5?widgetId=69f3a8cb14fe984a5f1af6ff";
const SCRIPT_SRC = "https://reputationhub.site/reputation/assets/review-widget.js";

const ReviewWidget = () => {
  const widgetSrc = useMemo(() => embedUrlWithButtonColor(WIDGET_SRC_BASE), []);

  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="section-padding bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--primary)/0.06)_100%)]">
      <div className="container-max">
        <div className="mb-12 text-center md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 inline-block text-sm font-bold uppercase tracking-widest text-primary"
          >
            Reviews
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
          >
            What Our <span className="text-gradient-primary">Clients</span> Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-xl text-base text-muted-foreground sm:text-lg"
          >
            5-star service across North Texas
          </motion.p>
        </div>
        <iframe
          className="lc_reviews_widget w-full"
          src={widgetSrc}
          frameBorder="0"
          scrolling="no"
          style={{ minWidth: "100%", width: "100%" }}
          title="Customer reviews"
        />
      </div>
    </section>
  );
};

export default ReviewWidget;
