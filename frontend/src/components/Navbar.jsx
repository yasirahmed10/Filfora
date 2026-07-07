import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Calendar, Shield } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Gallery", path: "/gallery" },
    { name: "Reservations", path: "/reservations" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  const isAdminPage = location.pathname.startsWith("/admin");
  if (isAdminPage) {
    return null;
  }

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "glass-nav py-3 shadow-lg" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-playfair text-3xl font-bold tracking-wider text-brand-gold">
                Filfora
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                id={`nav-${link.name.toLowerCase()}`}
                to={link.path}
                className={`font-poppins text-sm tracking-widest uppercase transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-brand-gold border-b border-brand-gold pb-1"
                    : "text-brand-cream hover:text-brand-gold"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              id="nav-cta-admin"
              to="/admin/login"
              className="text-brand-cream hover:text-brand-gold transition-colors duration-200"
              title="Admin Panel"
            >
              <Shield size={18} />
            </Link>
            <a
              id="nav-cta-call"
              href="tel:+1234567890"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-gold/30 hover:border-brand-gold text-brand-gold text-sm tracking-wider uppercase transition-all duration-300"
            >
              <Phone size={14} /> Call
            </a>
            <Link
              id="nav-cta-book"
              to="/reservations"
              className="flex items-center gap-2 bg-brand-maroon hover:bg-brand-maroon/80 text-white px-5 py-2.5 rounded-full font-poppins text-sm tracking-wider uppercase gold-glow-hover transition-all duration-300"
            >
              <Calendar size={14} /> Reserve
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link
              to="/admin/login"
              className="text-brand-cream hover:text-brand-gold transition-colors duration-200"
            >
              <Shield size={18} />
            </Link>
            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-cream hover:text-brand-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden glass-nav absolute top-20 left-0 w-full px-4 pt-2 pb-6 space-y-3 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              id={`mobile-nav-${link.name.toLowerCase()}`}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2.5 rounded-md text-base font-poppins tracking-wider uppercase transition-colors ${
                isActive(link.path)
                  ? "bg-brand-maroon/20 text-brand-gold"
                  : "text-brand-cream hover:bg-brand-gray"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              id="mobile-nav-call"
              href="tel:+1234567890"
              className="flex justify-center items-center gap-2 w-full py-3 rounded-full border border-brand-gold/45 text-brand-gold tracking-widest uppercase text-sm"
            >
              <Phone size={16} /> Call Now
            </a>
            <Link
              id="mobile-nav-book"
              to="/reservations"
              onClick={() => setIsOpen(false)}
              className="flex justify-center items-center gap-2 w-full py-3 rounded-full bg-brand-maroon text-white tracking-widest uppercase text-sm"
            >
              <Calendar size={16} /> Book Table
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
