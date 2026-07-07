import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Clock, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Hide footer on admin dashboard to maintain focused admin operations
  const isAdminPage = window.location.pathname.startsWith("/admin");
  if (isAdminPage) {
    return null;
  }

  return (
    <footer id="main-footer" className="bg-brand-black border-t border-brand-gold/10 text-brand-cream pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand & Story */}
          <div className="space-y-4">
            <span className="font-playfair text-3xl font-bold tracking-wider text-brand-gold">
              Filfora
            </span>
            <p className="font-poppins text-sm text-gray-400 leading-relaxed">
              Experience the finest cuisine crafted by world-class chefs. Our focus is fresh ingredients, elegant presentation, and an unforgettable dining ambiance.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" id="footer-social-fb" className="hover:text-brand-gold transition-colors duration-200">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/filforabhopal?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" id="footer-social-ig" className="hover:text-brand-gold transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" id="footer-social-tw" className="hover:text-brand-gold transition-colors duration-200">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-brand-gold mb-6 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3 font-poppins text-sm">
              <li>
                <Link to="/about" id="footer-link-about" className="hover:text-brand-gold transition-colors">Our Story</Link>
              </li>
              <li>
                <Link to="/menu" id="footer-link-menu" className="hover:text-brand-gold transition-colors">Signature Menu</Link>
              </li>
              <li>
                <Link to="/gallery" id="footer-link-gallery" className="hover:text-brand-gold transition-colors">Photo Gallery</Link>
              </li>
              <li>
                <Link to="/reservations" id="footer-link-reservations" className="hover:text-brand-gold transition-colors">Book a Table</Link>
              </li>
              <li>
                <Link to="/contact" id="footer-link-contact" className="hover:text-brand-gold transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-brand-gold mb-6 uppercase tracking-wider">
              Opening Hours
            </h4>
            <ul className="space-y-3 font-poppins text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-brand-gold" />
                <div>
                  <span className="block text-white">Monday - Friday</span>
                  12:00 PM - 11:00 PM
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-brand-gold" />
                <div>
                  <span className="block text-white">Saturday - Sunday</span>
                  11:00 AM - 12:00 AM
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-brand-gold mb-6 uppercase tracking-wider">
              Get in Touch
            </h4>
            <ul className="space-y-4 font-poppins text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-brand-gold mt-1 flex-shrink-0" />
                <span>18A, Sultania Rd, BDA Colony, Bhopal, Madhya Pradesh 462001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-brand-gold flex-shrink-0" />
                <a href="tel:+919876543210" id="footer-contact-phone" className="hover:text-brand-gold text-white">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-brand-gold flex-shrink-0" />
                <a href="mailto:info@filfora.com" id="footer-contact-email" className="hover:text-brand-gold text-white">info@filfora.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* copyright and credentials */}
        <div className="border-t border-brand-gold/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-poppins">
          <p>&copy; {currentYear} Filfora Restaurant. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-gold">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-brand-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
