import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog-data";
import { CalendarDays, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";

const Blog = () => {
  const { openQuoteForm } = useQuoteForm();

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <section className="relative min-h-[280px] overflow-hidden">
          <img src="/pexels-miguel-cuenca-67882473-21327832.jpg" alt="Blog background" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 flex min-h-[280px] items-center justify-center px-4 text-center sm:h-[40vh] md:h-[50vh]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="mb-4 font-heading text-4xl font-bold tracking-wide text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Our Blog
              </h1>
              <p className="mx-auto max-w-2xl text-sm text-white/80 sm:text-lg md:text-xl">
                Practical painting and maintenance tips from our field experience.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-max">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {blogPosts.map((post, i) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex w-full"
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                    className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card card-hover-lift"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={post.cardImage}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs mb-3">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {post.date}
                        </div>
                        <h2 className="mb-2 line-clamp-2 font-heading text-lg font-bold tracking-wide text-foreground transition-colors group-hover:text-primary sm:text-xl">
                          {post.title}
                        </h2>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                          {post.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-1 text-primary font-semibold text-sm mt-auto">
                          Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
            </div>

            <div className="mt-10 flex justify-center sm:mt-12">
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

export default Blog;
