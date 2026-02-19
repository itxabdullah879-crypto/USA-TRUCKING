import { Link } from "react-router";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="footer-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-[#FACC15]">101</span> Solutions
            </h3>
            <p className="text-gray-300 mb-4">
              Professional truck dispatch services across all 48 states. Helping owner-operators and fleet owners maximize profits.
            </p>
            <div className="button-group">
              <a href="tel:+1234567890" className="hover:text-[#FACC15] transition-colors" aria-label="Call 101 Solutions">
                <Phone className="w-5 h-5" />
              </a>
              <a href="mailto:info@101solutions.com" className="hover:text-[#FACC15] transition-colors" aria-label="Email 101 Solutions">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://wa.me/1234567890" className="hover:text-[#FACC15] transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/services/semi-truck" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  Truck Dispatch Services
                </Link>
              </li>
              <li>
                <Link to="/services/flatbed" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  Flatbed Dispatch Services
                </Link>
              </li>
              <li>
                <Link to="/services/reefer" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  Reefer Dispatch Services
                </Link>
              </li>
              <li>
                <Link to="/services/power-only" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  Power-Only Dispatch Services
                </Link>
              </li>
              <li>
                <Link to="/services/hotshot" className="text-gray-300 hover:text-[#FACC15] transition-colors">
                  Hotshot Dispatch Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Call us:</p>
                  <a href="tel:+1234567890" className="hover:text-[#FACC15] transition-colors">
                    (123) 456-7890
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Email:</p>
                  <a href="mailto:info@101solutions.com" className="hover:text-[#FACC15] transition-colors">
                    info@101solutions.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Serving all 48 states</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} 101 Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
