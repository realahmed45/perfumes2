import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Minus, Plus, ArrowLeft, CheckCircle } from "lucide-react";
import { perfumes } from "../data/perfumes";
import { useCartStore } from "../store/store";
import { useNotificationStore } from "../store/notificationStore";
import { formatPriceSimple } from "../utils/formatPrice";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const addNotification = useNotificationStore(
    (state) => state.addNotification,
  );

  const product = perfumes.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-luxury-charcoal mb-4">
            Product not found
          </h2>
          <button
            onClick={() => navigate("/collection")}
            className="px-8 py-3 bg-luxury-gold text-white font-semibold tracking-wider uppercase"
          >
            Back to Collection
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    addNotification(`${product.name} added to cart!`, "success");
  };

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("/collection")}
          className="flex items-center gap-2 text-luxury-charcoal hover:text-luxury-gold transition-colors duration-300 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium tracking-wider uppercase">
            Back to Collection
          </span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="sharp-card overflow-hidden"
          >
            <div className="aspect-[3/4] bg-luxury-cream">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-block px-4 py-2 bg-luxury-cream mb-4">
                <span className="text-sm font-bold tracking-wider uppercase text-luxury-gold">
                  {product.category}
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold text-luxury-charcoal mb-4">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-luxury-gold">
                {formatPriceSimple(product.price)}
              </p>
            </div>

            <div className="h-px bg-luxury-gold/20" />

            <p className="text-lg text-luxury-charcoal/70 leading-relaxed">
              {product.description}
            </p>

            {/* Fragrance Notes */}
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-semibold text-luxury-charcoal">
                Fragrance Notes
              </h3>

              {["top", "middle", "base"].map((layer) => (
                <div key={layer}>
                  <h4 className="text-sm font-bold tracking-wider uppercase text-luxury-gold mb-2">
                    {layer} Notes
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.notes[layer].map((note, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-luxury-cream text-luxury-charcoal text-sm"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Intensity", value: product.intensity },
                { label: "Longevity", value: product.longevity },
                { label: "Sillage", value: product.sillage },
              ].map((spec, index) => (
                <div key={index} className="sharp-card p-4 text-center">
                  <p className="text-xs font-bold tracking-wider uppercase text-luxury-gold mb-2">
                    {spec.label}
                  </p>
                  <p className="text-sm text-luxury-charcoal font-medium">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="h-px bg-luxury-gold/20" />

            {/* Quantity and Add to Cart */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold tracking-wider uppercase text-luxury-charcoal">
                  Quantity
                </span>
                <div className="flex items-center sharp-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-4 hover:bg-luxury-cream transition-colors duration-300"
                  >
                    <Minus className="w-5 h-5 text-luxury-charcoal" />
                  </button>
                  <span className="px-8 py-4 text-lg font-bold text-luxury-charcoal border-x border-luxury-gold/20">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-4 hover:bg-luxury-cream transition-colors duration-300"
                  >
                    <Plus className="w-5 h-5 text-luxury-charcoal" />
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="w-full px-8 py-5 bg-luxury-gold text-white font-bold tracking-wider uppercase transition-all duration-300 hover:bg-luxury-darkgold flex items-center justify-center gap-3 group"
              >
                <ShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                Add to Cart
              </motion.button>

              <div className="flex items-start gap-3 p-4 bg-luxury-cream">
                <CheckCircle className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                <div className="text-sm text-luxury-charcoal/70">
                  <p className="font-semibold mb-1">
                    Free shipping on orders over Rs. 150,000
                  </p>
                  <p>Cash on Delivery available</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
