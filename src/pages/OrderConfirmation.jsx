import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Package, Truck, Home } from "lucide-react";
import confetti from "canvas-confetti";
import { useOrderStore } from "../store/store";
import { formatPriceSimple } from "../utils/formatPrice";

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const currentOrder = useOrderStore((state) => state.currentOrder);

  useEffect(() => {
    // Trigger confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#B8860B", "#DAA520", "#FFFEF0"],
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#B8860B", "#DAA520", "#FFFEF0"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  if (!currentOrder) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-luxury-charcoal mb-4">
            Order not found
          </h2>
          <Link to="/">
            <button className="px-8 py-3 bg-luxury-gold text-white font-semibold tracking-wider uppercase">
              Return Home
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 bg-luxury-gold mx-auto mb-6 flex items-center justify-center"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-display font-bold text-luxury-charcoal mb-4">
            Order Placed Successfully!
          </h1>

          <p className="text-xl text-luxury-charcoal/70 mb-2">
            Thank you for your purchase
          </p>

          <p className="text-lg text-luxury-charcoal/60">
            Order ID:{" "}
            <span className="font-mono font-bold text-luxury-gold">
              {currentOrder.id}
            </span>
          </p>
        </motion.div>

        {/* Order Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="sharp-card p-8 mb-12"
        >
          <h2 className="text-2xl font-display font-bold text-luxury-charcoal mb-8">
            Order Status
          </h2>

          <div className="space-y-8">
            {[
              {
                icon: CheckCircle,
                title: "Order Placed",
                description:
                  "Your order has been received and is awaiting confirmation",
                status: "completed",
              },
              {
                icon: Package,
                title: "Processing",
                description: "We will confirm and prepare your order",
                status: "pending",
              },
              {
                icon: Truck,
                title: "On the Way",
                description: "Your order will be shipped to your address",
                status: "pending",
              },
              {
                icon: Home,
                title: "Delivered",
                description: "Cash on Delivery - Pay when you receive",
                status: "pending",
              },
            ].map((step, index) => (
              <div key={index} className="flex gap-6">
                <div
                  className={`w-12 h-12 flex-shrink-0 flex items-center justify-center ${
                    step.status === "completed"
                      ? "bg-luxury-gold"
                      : "bg-luxury-cream"
                  }`}
                >
                  <step.icon
                    className={`w-6 h-6 ${
                      step.status === "completed"
                        ? "text-white"
                        : "text-luxury-gold"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <h3
                    className={`text-lg font-bold mb-1 ${
                      step.status === "completed"
                        ? "text-luxury-charcoal"
                        : "text-luxury-charcoal/50"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-sm ${
                      step.status === "completed"
                        ? "text-luxury-charcoal/70"
                        : "text-luxury-charcoal/40"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="sharp-card p-8 mb-12"
        >
          <h2 className="text-2xl font-display font-bold text-luxury-charcoal mb-6">
            Order Details
          </h2>

          <div className="space-y-4 mb-6">
            {currentOrder.items.map((item) => (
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
                    Quantity: {item.quantity}
                  </p>
                  <p className="text-sm font-bold text-luxury-gold mt-1">
                    {formatPriceSimple(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-4 border-t border-luxury-gold/20">
            <div className="flex justify-between text-luxury-charcoal">
              <span>Subtotal</span>
              <span className="font-semibold">
                {formatPriceSimple(currentOrder.total)}
              </span>
            </div>
            <div className="flex justify-between text-luxury-charcoal">
              <span>Shipping</span>
              <span className="font-semibold text-luxury-gold">FREE</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-luxury-charcoal pt-2">
              <span>Total</span>
              <span className="text-luxury-gold">
                {formatPriceSimple(currentOrder.total)}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Delivery Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="sharp-card p-8 mb-12"
        >
          <h2 className="text-2xl font-display font-bold text-luxury-charcoal mb-6">
            Delivery Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-luxury-charcoal/70">
            <div>
              <p className="text-sm font-bold tracking-wider uppercase text-luxury-gold mb-2">
                Name
              </p>
              <p>{currentOrder.fullName}</p>
            </div>
            <div>
              <p className="text-sm font-bold tracking-wider uppercase text-luxury-gold mb-2">
                Phone
              </p>
              <p>{currentOrder.phone}</p>
            </div>
            <div>
              <p className="text-sm font-bold tracking-wider uppercase text-luxury-gold mb-2">
                Email
              </p>
              <p>{currentOrder.email}</p>
            </div>
            <div>
              <p className="text-sm font-bold tracking-wider uppercase text-luxury-gold mb-2">
                Payment
              </p>
              <p>Cash on Delivery</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-sm font-bold tracking-wider uppercase text-luxury-gold mb-2">
                Address
              </p>
              <p>
                {currentOrder.address}, {currentOrder.city},{" "}
                {currentOrder.postalCode}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/collection" className="flex-1">
            <button className="w-full px-8 py-4 bg-luxury-gold text-white font-bold tracking-wider uppercase transition-all duration-300 hover:bg-luxury-darkgold">
              Continue Shopping
            </button>
          </Link>
          <Link to="/" className="flex-1">
            <button className="w-full px-8 py-4 bg-white text-luxury-charcoal font-semibold tracking-wider uppercase sharp-border hover:border-luxury-gold transition-all duration-300">
              Return Home
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
