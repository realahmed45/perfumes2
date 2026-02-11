import { Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-cream border-t border-luxury-gold/20 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="text-4xl font-display font-bold text-luxury-charcoal mb-4">
              ZYRAH
            </h2>
            <p className="text-luxury-charcoal/70 leading-relaxed max-w-md">
              Crafting extraordinary fragrances for extraordinary moments. Each
              bottle tells a story of luxury, passion, and timeless elegance.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white sharp-border hover:bg-luxury-gold hover:border-luxury-gold group transition-all duration-300"
              >
                <Instagram className="w-5 h-5 text-luxury-charcoal group-hover:text-white transition-colors duration-300" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white sharp-border hover:bg-luxury-gold hover:border-luxury-gold group transition-all duration-300"
              >
                <Facebook className="w-5 h-5 text-luxury-charcoal group-hover:text-white transition-colors duration-300" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white sharp-border hover:bg-luxury-gold hover:border-luxury-gold group transition-all duration-300"
              >
                <Twitter className="w-5 h-5 text-luxury-charcoal group-hover:text-white transition-colors duration-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-semibold text-luxury-charcoal mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-luxury-charcoal/70 hover:text-luxury-gold transition-colors duration-300 uppercase text-sm tracking-wider"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/collection"
                  className="text-luxury-charcoal/70 hover:text-luxury-gold transition-colors duration-300 uppercase text-sm tracking-wider"
                >
                  Collection
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-luxury-charcoal/70 hover:text-luxury-gold transition-colors duration-300 uppercase text-sm tracking-wider"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-display font-semibold text-luxury-charcoal mb-4 uppercase tracking-wider">
              Contact
            </h3>
            <div className="space-y-3 text-luxury-charcoal/70">
              <a
                href="mailto:hello@zyrah.com"
                className="flex items-center gap-2 hover:text-luxury-gold transition-colors duration-300 text-sm"
              >
                <Mail className="w-4 h-4" />
                hello@zyrah.com
              </a>
              <p className="text-sm leading-relaxed">
                Luxury Avenue, Fashion District
                <br />
                Karachi, Pakistan
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-luxury-gold/20">
          <p className="text-center text-luxury-charcoal/60 text-sm tracking-wider">
            © {currentYear} ZYRAH. All rights reserved. Crafted with excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
