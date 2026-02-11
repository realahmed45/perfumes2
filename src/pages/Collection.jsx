import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, ArrowRight } from "lucide-react";
import { perfumes, categories } from "../data/perfumes";
import { formatPriceSimple } from "../utils/formatPrice";

const Collection = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredPerfumes = perfumes
    .filter((perfume) => {
      const matchesCategory =
        selectedCategory === "all" || perfume.category === selectedCategory;
      const matchesSearch =
        perfume.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        perfume.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Header */}
      <section className="bg-luxury-cream py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto text-center"
        >
          <h1 className="text-6xl md:text-7xl font-display font-bold text-luxury-charcoal mb-6">
            Our Collection
          </h1>
          <p className="text-xl text-luxury-charcoal/70 max-w-2xl mx-auto">
            Explore our curated selection of premium fragrances, each telling
            its own unique story.
          </p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Filters */}
        <div className="mb-12 space-y-6">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-charcoal/40" />
            <input
              type="text"
              placeholder="Search perfumes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white sharp-border text-luxury-charcoal placeholder-luxury-charcoal/40 focus:outline-none focus:border-luxury-gold transition-colors duration-300"
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Categories */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 font-medium tracking-wider uppercase text-sm transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-luxury-gold text-white"
                      : "bg-white text-luxury-charcoal sharp-border hover:border-luxury-gold"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="w-5 h-5 text-luxury-charcoal" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-6 py-3 bg-white sharp-border text-luxury-charcoal font-medium uppercase text-sm focus:outline-none focus:border-luxury-gold transition-colors duration-300"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPerfumes.map((perfume, index) => (
            <motion.div
              key={perfume.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/product/${perfume.id}`} className="group block">
                <div className="sharp-card overflow-hidden">
                  <div className="aspect-[3/4] overflow-hidden bg-luxury-cream relative">
                    <img
                      src={perfume.image}
                      alt={perfume.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 px-4 py-2 bg-white/90 backdrop-blur-sm">
                      <span className="text-xs font-bold tracking-wider uppercase text-luxury-gold">
                        {perfume.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 bg-white">
                    <h3 className="text-2xl font-display font-semibold text-luxury-charcoal mb-3">
                      {perfume.name}
                    </h3>
                    <p className="text-luxury-charcoal/60 text-sm mb-4 line-clamp-2">
                      {perfume.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-luxury-gold/20">
                      <span className="text-2xl font-bold text-luxury-gold">
                        {formatPriceSimple(perfume.price)}
                      </span>
                      <div className="flex items-center gap-2 text-luxury-charcoal group-hover:text-luxury-gold transition-colors duration-300">
                        <span className="text-sm font-medium tracking-wider uppercase">
                          View
                        </span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredPerfumes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-2xl text-luxury-charcoal/60 font-display">
              No perfumes found matching your criteria.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Collection;
