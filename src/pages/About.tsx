import { motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, Users, Award, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <img
            src="/pexels-miguel-cuenca-67882473-21327832.jpg"
            alt="About Us"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
          <div className="relative z-10 flex items-center justify-center h-full text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white mb-4 tracking-wide font-bold">
                About Us
              </h1>
              <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
                Built on craftsmanship, communication, and premium paint finishes.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-max max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6 tracking-wide font-bold">
                Our Story
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Oro Valley Painting was founded to provide North Texas property owners with dependable, high-end painting and repair solutions.
              </p>
              <p className="text-foreground/80 leading-relaxed mb-4">
                We combine disciplined preparation, premium coatings, and detail-first execution to deliver results that look refined and last longer.
              </p>
              <p className="text-foreground/80 leading-relaxed mb-6">
                Our team serves clients from Mesquite to surrounding communities with a clean process and transparent communication from start to finish.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="container-max">
            <h2 className="font-heading text-4xl md:text-5xl text-foreground text-center mb-12 tracking-wide font-bold">
              Lorem Ipsum Dolor
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: CheckCircle, title: "Lorem Ipsum", desc: "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore." },
                { icon: Users, title: "Dolor Sit", desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." },
                { icon: Award, title: "Amet Consectetur", desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum." },
                { icon: Heart, title: "Adipiscing Elit", desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui." },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bento-card text-center"
                >
                  <div className="icon-well mx-auto mb-4 h-14 w-14 rounded-2xl">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-xl text-foreground mb-2 tracking-wide font-bold">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-max">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bento-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="icon-well h-10 w-10 rounded-full">
                    <Award className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-2xl text-foreground tracking-wide font-bold">Our Mission</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="bento-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="icon-well h-10 w-10 rounded-full">
                    <Heart className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-2xl text-foreground tracking-wide font-bold">Our Vision</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="container-max max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6 tracking-wide font-bold">
                Our Promise
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p className="text-foreground/80 leading-relaxed mb-4">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
