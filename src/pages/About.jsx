import { motion } from "framer-motion";
import { Sparkles, Award, Shield, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Hero */}
      <section className="bg-luxury-cream py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-6xl md:text-7xl font-display font-bold text-luxury-charcoal mb-6">
            Our Story
          </h1>
          <p className="text-xl text-luxury-charcoal/70 leading-relaxed">
            Crafting extraordinary moments through the art of fragrance
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-16 h-1 bg-luxury-gold mb-6" />
            <h2 className="text-4xl font-display font-bold text-luxury-charcoal mb-6">
              The Art of Perfection
            </h2>
            <div className="space-y-4 text-luxury-charcoal/70 leading-relaxed">
              <p>
                ZYRAH was born from a singular vision: to create fragrances that
                transcend mere scent and become memories, emotions, and defining
                moments in time.
              </p>
              <p>
                Every bottle we craft is a testament to our unwavering
                commitment to excellence. We source only the finest ingredients
                from around the world—rare oud from Southeast Asia, precious
                rose petals from Turkey, and exquisite vanilla from Madagascar.
              </p>
              <p>
                Our master perfumers blend tradition with innovation, creating
                compositions that are both timeless and contemporary. Each
                fragrance tells a story, evokes an emotion, and leaves an
                unforgettable impression.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="sharp-card overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80"
              alt="Luxury perfume"
              className="w-full h-96 object-cover"
            />
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {[
            {
              icon: Sparkles,
              title: "Excellence",
              description:
                "Only the finest ingredients and craftsmanship in every bottle",
            },
            {
              icon: Award,
              title: "Luxury",
              description:
                "Premium fragrances that embody sophistication and elegance",
            },
            {
              icon: Shield,
              title: "Quality",
              description:
                "Rigorous testing ensures exceptional longevity and performance",
            },
            {
              icon: Heart,
              title: "Passion",
              description:
                "Crafted with love and dedication to the art of perfumery",
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-luxury-cream mx-auto mb-4 flex items-center justify-center">
                <value.icon className="w-8 h-8 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-display font-semibold text-luxury-charcoal mb-3">
                {value.title}
              </h3>
              <p className="text-luxury-charcoal/70 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="sharp-card p-12 text-center"
        >
          <div className="w-24 h-1 bg-luxury-gold mx-auto mb-8" />
          <h2 className="text-4xl font-display font-bold text-luxury-charcoal mb-6">
            Our Philosophy
          </h2>
          <p className="text-xl text-luxury-charcoal/70 leading-relaxed max-w-3xl mx-auto">
            We believe that luxury is not just about price—it's about
            experience, quality, and the emotions that a fragrance evokes. Every
            ZYRAH perfume is designed to be more than a scent; it's a signature,
            a statement, and a part of who you are.
          </p>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="bg-luxury-cream py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-luxury-charcoal mb-6">
            Experience the Difference
          </h2>
          <p className="text-xl text-luxury-charcoal/70 mb-8">
            Discover fragrances that define elegance and sophistication
          </p>
          <motion.a
            href="/collection"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button className="px-12 py-5 bg-luxury-gold text-white font-bold tracking-wider uppercase transition-all duration-300 hover:bg-luxury-darkgold">
              Explore Collection
            </button>
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
