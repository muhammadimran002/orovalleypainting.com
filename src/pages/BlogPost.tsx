import { useParams, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog-data";
import { CalendarDays, User, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const { openQuoteForm } = useQuoteForm();

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <TopBar />
        <Navbar />
        <main className="section-padding">
          <div className="container-max text-center py-20">
            <h1 className="font-heading text-4xl text-foreground mb-4 tracking-wide font-bold">Post Not Found</h1>
            <Link to="/blog" className="text-primary font-semibold hover:underline">
              ← Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <section className="relative min-h-[300px] overflow-hidden py-14 md:py-24">
          <img src="/pexels-miguel-cuenca-67882473-21327832.jpg" alt={post.title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="container-max px-4 text-center">
            <div className="relative z-10 max-w-3xl mx-auto">
              <h1 className="mb-4 font-heading text-3xl font-bold tracking-wide text-white sm:text-4xl md:text-5xl lg:text-6xl">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-white/80 sm:gap-4 sm:text-sm">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" /> {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" /> {post.author}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-max max-w-3xl">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-primary font-semibold text-sm mb-8 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
            <article>
              {post.images[0] && (
                <img
                  src={post.images[0]}
                  alt={`${post.title} visual`}
                  className="mb-8 h-[260px] w-full rounded-2xl object-cover md:h-[360px]"
                  loading="lazy"
                />
              )}
              {post.content.map((paragraph, index) => (
                <p key={index} className="text-foreground/80 leading-relaxed text-base md:text-lg mb-6">
                  {paragraph}
                </p>
              ))}
            </article>

            <div className="mt-10 flex justify-center">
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

export default BlogPost;
