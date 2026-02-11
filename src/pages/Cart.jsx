import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "../store/store";
import { useNotificationStore } from "../store/notificationStore";
import { formatPriceSimple } from "../utils/formatPrice";

const Cart = () => {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();
  const addNotification = useNotificationStore(
    (state) => state.addNotification,
  );

  const handleRemove = (item) => {
    removeItem(item.id);
    addNotification(`${item.name} removed from cart`, "info");
  };

  const handleQuantityChange = (item, newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  const total = getTotal();
  const freeShippingThreshold = 150000;
  const shippingCost = total >= freeShippingThreshold ? 0 : 0;
  const finalTotal = total + shippingCost;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-white flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-luxury-cream mx-auto mb-6 flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-luxury-gold" />
          </div>
          <h2 className="text-4xl font-display font-bold text-luxury-charcoal mb-4">
            Your cart is empty
          </h2>
          <p className="text-luxury-charcoal/60 mb-8">
            Discover our exquisite collection of premium fragrances
          </p>
          <Link to="/collection">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-luxury-gold text-white font-semibold tracking-wider uppercase transition-all duration-300 hover:bg-luxury-darkgold"
            >
              Explore Collection
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-display font-bold text-luxury-charcoal mb-12"
        >
          Shopping Cart
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="sharp-card p-6 flex gap-6"
              >
                <Link to={`/product/${item.id}`} className="flex-shrink-0">
                  <div className="w-32 h-40 bg-luxury-cream overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <Link to={`/product/${item.id}`}>
                      <h3 className="text-2xl font-display font-semibold text-luxury-charcoal mb-2 hover:text-luxury-gold transition-colors duration-300">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-luxury-charcoal/60 uppercase tracking-wider mb-4">
                      {item.category}
                    </p>
                    <p className="text-2xl font-bold text-luxury-gold">
                      {formatPriceSimple(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center sharp-border">
                      <button
                        onClick={() =>
                          handleQuantityChange(item, item.quantity - 1)
                        }
                        className="p-3 hover:bg-luxury-cream transition-colors duration-300"
                      >
                        <Minus className="w-4 h-4 text-luxury-charcoal" />
                      </button>
                      <span className="px-6 py-3 text-lg font-bold text-luxury-charcoal border-x border-luxury-gold/20">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item, item.quantity + 1)
                        }
                        className="p-3 hover:bg-luxury-cream transition-colors duration-300"
                      >
                        <Plus className="w-4 h-4 text-luxury-charcoal" />
                      </button>
                    </div>

                    <button
                      onClick={() => handleRemove(item)}
                      className="p-3 text-luxury-charcoal hover:text-red-600 hover:bg-red-50 transition-all duration-300 group"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="sharp-card p-8 space-y-6 sticky top-28">
              <h2 className="text-2xl font-display font-bold text-luxury-charcoal">
                Order Summary
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between text-luxury-charcoal/70">
                  <span>Subtotal</span>
                  <span className="font-semibold">
                    {formatPriceSimple(total)}
                  </span>
                </div>

                <div className="flex justify-between text-luxury-charcoal/70">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {total >= freeShippingThreshold
                      ? "FREE"
                      : formatPriceSimple(shippingCost)}
                  </span>
                </div>

                {total < freeShippingThreshold && (
                  <div className="p-4 bg-luxury-cream text-sm text-luxury-charcoal/70">
                    Add {formatPriceSimple(freeShippingThreshold - total)} more
                    for free shipping
                  </div>
                )}

                <div className="h-px bg-luxury-gold/20" />

                <div className="flex justify-between text-xl font-display font-bold text-luxury-charcoal">
                  <span>Total</span>
                  <span className="text-luxury-gold">
                    {formatPriceSimple(finalTotal)}
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/checkout")}
                className="w-full px-8 py-4 bg-luxury-gold text-white font-bold tracking-wider uppercase transition-all duration-300 hover:bg-luxury-darkgold flex items-center justify-center gap-3 group"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>

              <Link to="/collection">
                <button className="w-full px-8 py-4 bg-white text-luxury-charcoal font-semibold tracking-wider uppercase sharp-border hover:border-luxury-gold transition-all duration-300">
                  Continue Shopping
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
