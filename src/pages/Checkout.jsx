import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, CreditCard, CheckCircle } from "lucide-react";
import { useCartStore, useOrderStore } from "../store/store";
import { useNotificationStore } from "../store/notificationStore";
import { formatPriceSimple } from "../utils/formatPrice";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCartStore();
  const addOrder = useOrderStore((state) => state.addOrder);
  const addNotification = useNotificationStore(
    (state) => state.addNotification,
  );

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const order = addOrder({
      ...formData,
      items,
      total: getTotal(),
      paymentMethod: "Cash on Delivery",
    });

    clearCart();
    addNotification("Order placed successfully!", "success");
    navigate(`/order-confirmation/${order.id}`);
  };

  const total = getTotal();

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-display font-bold text-luxury-charcoal mb-12"
        >
          Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Delivery Information */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="sharp-card p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Package className="w-6 h-6 text-luxury-gold" />
                  <h2 className="text-2xl font-display font-bold text-luxury-charcoal">
                    Delivery Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold tracking-wider uppercase text-luxury-charcoal mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white sharp-border text-luxury-charcoal focus:outline-none focus:border-luxury-gold transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold tracking-wider uppercase text-luxury-charcoal mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white sharp-border text-luxury-charcoal focus:outline-none focus:border-luxury-gold transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold tracking-wider uppercase text-luxury-charcoal mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white sharp-border text-luxury-charcoal focus:outline-none focus:border-luxury-gold transition-colors duration-300"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold tracking-wider uppercase text-luxury-charcoal mb-2">
                      Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white sharp-border text-luxury-charcoal focus:outline-none focus:border-luxury-gold transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold tracking-wider uppercase text-luxury-charcoal mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white sharp-border text-luxury-charcoal focus:outline-none focus:border-luxury-gold transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold tracking-wider uppercase text-luxury-charcoal mb-2">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white sharp-border text-luxury-charcoal focus:outline-none focus:border-luxury-gold transition-colors duration-300"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="sharp-card p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-luxury-gold" />
                  <h2 className="text-2xl font-display font-bold text-luxury-charcoal">
                    Payment Method
                  </h2>
                </div>

                <div className="p-6 bg-luxury-cream sharp-border border-luxury-gold">
                  <div className="flex items-start gap-4">
                    <Package className="w-6 h-6 text-luxury-gold flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-display font-semibold text-luxury-charcoal mb-2">
                        Cash on Delivery
                      </h3>
                      <p className="text-luxury-charcoal/70">
                        Pay with cash when your order is delivered to your
                        doorstep. Our courier will bring your order and collect
                        payment at delivery.
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-luxury-gold">
                        <CheckCircle className="w-5 h-5" />
                        <span className="font-semibold">
                          Selected Payment Method
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-8 py-5 bg-luxury-gold text-white font-bold tracking-wider uppercase transition-all duration-300 hover:bg-luxury-darkgold"
              >
                Place Order
              </motion.button>
            </form>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="sharp-card p-8 space-y-6 sticky top-28">
              <h2 className="text-2xl font-display font-bold text-luxury-charcoal">
                Order Summary
              </h2>

              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-4 border-b border-luxury-gold/20"
                  >
                    <div className="w-16 h-20 bg-luxury-cream flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-luxury-charcoal mb-1">
                        {item.name}
                      </h4>
                      <p className="text-sm text-luxury-charcoal/60">
                        Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-bold text-luxury-gold mt-1">
                        {formatPriceSimple(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex justify-between text-luxury-charcoal">
                  <span>Subtotal</span>
                  <span className="font-semibold">
                    {formatPriceSimple(total)}
                  </span>
                </div>
                <div className="flex justify-between text-luxury-charcoal">
                  <span>Shipping</span>
                  <span className="font-semibold text-luxury-gold">FREE</span>
                </div>
                <div className="h-px bg-luxury-gold/20" />
                <div className="flex justify-between text-xl font-display font-bold text-luxury-charcoal">
                  <span>Total</span>
                  <span className="text-luxury-gold">
                    {formatPriceSimple(total)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
