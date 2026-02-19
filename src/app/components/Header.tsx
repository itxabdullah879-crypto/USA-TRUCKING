import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const services = [
    { name: "Semi Truck", path: "/services/semi-truck" },
    { name: "Flatbed", path: "/services/flatbed" },
    { name: "Stepdeck", path: "/services/stepdeck" },
    { name: "Reefer", path: "/services/reefer" },
    { name: "Dry Van", path: "/services/dry-van" },
    { name: "Power Only", path: "/services/power-only" },
    { name: "Hotshot", path: "/services/hotshot" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" aria-label="101 Solutions – Home">
            <div className="text-2xl font-bold">
              <span className="text-[#FACC15]">101</span> Solutions
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`hover:text-[#FACC15] transition-colors ${isActive("/") ? "text-[#FACC15]" : ""
                }`}
            >
              Home
            </Link>

            <div className="relative group">
              <button className="flex items-center space-x-1 hover:text-[#FACC15] transition-colors">
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-white text-[#0F172A] rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-2 hover:bg-[#1E40AF] hover:text-white transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/pricing"
              className={`hover:text-[#FACC15] transition-colors ${isActive("/pricing") ? "text-[#FACC15]" : ""
                }`}
            >
              Pricing
            </Link>
            <Link
              to="/why-choose-us"
              className={`hover:text-[#FACC15] transition-colors ${isActive("/why-choose-us") ? "text-[#FACC15]" : ""
                }`}
            >
              Why Choose Us
            </Link>
            <Link
              to="/about"
              className={`hover:text-[#FACC15] transition-colors ${isActive("/about") ? "text-[#FACC15]" : ""
                }`}
            >
              About
            </Link>
            <Link
              to="/faq"
              className={`hover:text-[#FACC15] transition-colors ${isActive("/faq") ? "text-[#FACC15]" : ""
                }`}
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className={`hover:text-[#FACC15] transition-colors ${isActive("/contact") ? "text-[#FACC15]" : ""
                }`}
            >
              Contact
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex button-group">
            <a href="tel:+1234567890" className="flex items-center space-x-2 hover:text-[#FACC15] transition-colors">
              <Phone className="w-4 h-4" />
              <span>(123) 456-7890</span>
            </a>
            <Link to="/get-started">
              <Button variant="primary" className="magnetic">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 space-y-4">
            <Link
              to="/"
              className="block hover:text-[#FACC15] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>

            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center space-x-1 hover:text-[#FACC15] transition-colors w-full"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="ml-4 mt-2 space-y-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className={`block text-sm hover:text-[#FACC15] transition-colors ${isActive(service.path) ? "text-[#FACC15] font-bold" : ""}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/pricing"
              className="block hover:text-[#FACC15] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              to="/why-choose-us"
              className="block hover:text-[#FACC15] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Why Choose Us
            </Link>
            <Link
              to="/about"
              className="block hover:text-[#FACC15] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/faq"
              className="block hover:text-[#FACC15] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className="block hover:text-[#FACC15] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <div className="pt-4 space-y-3">
              <a href="tel:+1234567890" className="flex items-center space-x-2 hover:text-[#FACC15] transition-colors">
                <Phone className="w-4 h-4" />
                <span>(123) 456-7890</span>
              </a>
              <Link to="/get-started" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
