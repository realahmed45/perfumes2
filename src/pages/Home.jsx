import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import Scene3D from "../components/3d/Scene3D";
import { perfumes } from "../data/perfumes";
import { formatPriceSimple } from "../utils/formatPrice";

const Home = () => {
  const featuredPerfumes = perfumes.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section with 3D */}
      <section className="relative h-screen bg-gradient-to-b from-luxury-cream to-white">
        <div className="absolute inset-0">
          <Scene3D />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm sharp-border">
                <Sparkles className="w-4 h-4 text-luxury-gold" />
                <span className="text-sm tracking-widest uppercase text-luxury-charcoal">
                  Premium Fragrance Collection
                </span>
              </div>

              <h1 className="text-7xl md:text-8xl font-display font-bold text-luxury-charcoal leading-none">
                ZYRAH
              </h1>

              <p className="text-xl md:text-2xl text-luxury-charcoal/70 max-w-2xl mx-auto leading-relaxed">
                Where luxury meets artistry. Discover fragrances that define
                elegance.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Link to="/collection">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 bg-luxury-gold text-white font-semibold tracking-wider uppercase transition-all duration-300 hover:bg-luxury-darkgold flex items-center gap-2 group"
                  >
                    Explore Collection
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.button>
                </Link>

                <Link to="/about">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 bg-white text-luxury-charcoal font-semibold tracking-wider uppercase sharp-border hover:border-luxury-gold transition-all duration-300"
                  >
                    Our Story
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-luxury-gold flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-luxury-gold"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold text-luxury-charcoal mb-4">
              Featured Collection
            </h2>
            <div className="w-24 h-1 bg-luxury-gold mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredPerfumes.map((perfume, index) => (
              <motion.div
                key={perfume.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={`/product/${perfume.id}`} className="group block">
                  <div className="sharp-card overflow-hidden">
                    <div className="aspect-[3/4] overflow-hidden bg-luxury-cream">
                      <img
                        src={perfume.image}
                        alt={perfume.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6 bg-white">
                      <h3 className="text-xl font-display font-semibold text-luxury-charcoal mb-2">
                        {perfume.name}
                      </h3>
                      <p className="text-luxury-charcoal/60 text-sm mb-4 line-clamp-2">
                        {perfume.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-luxury-gold">
                          {formatPriceSimple(perfume.price)}
                        </span>
                        <ArrowRight className="w-5 h-5 text-luxury-charcoal group-hover:text-luxury-gold group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link to="/collection">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-luxury-charcoal text-white font-semibold tracking-wider uppercase transition-all duration-300 hover:bg-luxury-gold"
              >
                View All Perfumes
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Luxury Promise */}
      <section className="py-24 px-6 lg:px-8 bg-luxury-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Premium Quality",
                description:
                  "Only the finest ingredients from around the world, carefully selected for exceptional fragrances.",
              },
              {
                title: "Long Lasting",
                description:
                  "Expertly crafted formulas ensure your scent lasts throughout the day and into the night.",
              },
              {
                title: "Luxury Packaging",
                description:
                  "Each bottle is a work of art, designed to complement your most elegant spaces.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-1 bg-luxury-gold mx-auto mb-6" />
                <h3 className="text-2xl font-display font-semibold text-luxury-charcoal mb-4">
                  {item.title}
                </h3>
                <p className="text-luxury-charcoal/70 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
