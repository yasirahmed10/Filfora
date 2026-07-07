import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Award, Compass, Heart, Star, Sparkles, CheckCircle2 } from "lucide-react";
import FoodCard from "../components/FoodCard";

// Swiper slider imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Home() {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // API base URL helper
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  useEffect(() => {
    // Fetch featured items (bestsellers)
    const fetchHomeData = async () => {
      try {
        const itemRes = await fetch(`${API_URL}/menu/items?is_bestseller=true`);
        const itemData = await itemRes.json();
        setFeaturedItems(itemData.slice(0, 3));

        const reviewRes = await fetch(`${API_URL}/reviews?featured_only=true`);
        const reviewData = await reviewRes.json();
        setReviews(reviewData);
      } catch (err) {
        console.error("Error fetching home page data:", err);
        // Fallbacks
        setFeaturedItems([
          {
            id: 1,
            name: "Filfora Signature Mutton Biryani",
            price: 480,
            is_veg: false,
            is_bestseller: true,
            spice_level: 2,
            image_url: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
            description: "Tender pieces of goat meat slow-cooked with basmati rice, saffron, clarified butter, and choice spices."
          },
          {
            id: 2,
            name: "Crispy Chilli Babycorn",
            price: 280,
            is_veg: true,
            is_bestseller: true,
            spice_level: 2,
            image_url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
            description: "Crisp babycorn tossed in a spicy, tangy Indo-Chinese sauce with onions and bell peppers."
          },
          {
            id: 3,
            name: "Paneer Tikka Multani",
            price: 340,
            is_veg: true,
            is_bestseller: true,
            spice_level: 1,
            image_url: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
            description: "Cottage cheese cubes marinated in a rich cream, cashew, and herb mixture, skewered with bell peppers and roasted in the clay tandoor."
          }
        ]);
        setReviews([
          {
            id: 1,
            name: "Ananya Sharma",
            rating: 5,
            comment: "Absolutely outstanding! The Mutton Biryani was exceptionally flavorful, tender and aromatic. The gold accents in the decor really make the space feel premium and elegant."
          },
          {
            id: 2,
            name: "Rajesh Verma",
            rating: 5,
            comment: "Wonderful ambiance, great food. The Tandoori Chicken was roasted to perfection—crisp on the outside and juicy inside. Courteous staff."
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div id="home-page" className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center bg-black overflow-hidden">
        {/* Background Image Parallax with dark overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80"
            alt="Cinematic Steak background"
            className="w-full h-full object-cover opacity-45 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-2"
          >
            <span className="w-8 h-[1px] bg-brand-gold" />
            <span className="text-brand-gold font-poppins text-xs sm:text-sm tracking-widest uppercase flex items-center gap-1.5">
              <Sparkles size={14} /> A Feast You Can't Resist
            </span>
            <span className="w-8 h-[1px] bg-brand-gold" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-playfair text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-tight"
          >
            Savor the Art of <br />
            <span className="text-gold-gradient">Fine Dining</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-2xl mx-auto font-poppins text-sm sm:text-base text-gray-300 leading-relaxed"
          >
            Filfora brings you an exquisite blend of authentic spices, premium fresh ingredients, and a luxury ambience that turns every meal into a celebration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              to="/reservations"
              className="flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-maroon/85 text-white px-8 py-4 rounded-full font-poppins font-semibold text-sm uppercase tracking-wider gold-glow transition-all duration-300 w-full sm:w-auto"
            >
              <Calendar size={18} /> Reserve a Table
            </Link>
            <Link
              to="/menu"
              className="flex items-center justify-center gap-2 bg-transparent hover:bg-brand-gold text-brand-gold hover:text-brand-black border border-brand-gold px-8 py-4 rounded-full font-poppins font-semibold text-sm uppercase tracking-wider transition-all duration-300 w-full sm:w-auto"
            >
              Explore Menu <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        {/* Floating scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-xs text-brand-gold tracking-widest uppercase opacity-75">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent animate-bounce" />
        </div>
      </section>

      {/* 2. ABOUT TEASER SECTION */}
      <section className="py-24 bg-brand-black px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Premium Images */}
          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
                alt="Filfora Interior Seating"
                className="w-full h-72 object-cover rounded-2xl gold-border"
              />
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=600&q=80"
                alt="Hygienic kitchen plating"
                className="w-full h-48 object-cover rounded-2xl"
              />
            </div>
            <div className="space-y-4 pt-12">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
                alt="Chef signature dish"
                className="w-full h-48 object-cover rounded-2xl"
              />
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80"
                alt="Dine-in experience"
                className="w-full h-72 object-cover rounded-2xl gold-border"
              />
            </div>
            <div className="absolute -inset-4 bg-brand-maroon/5 rounded-3xl -z-10 blur-xl" />
          </div>

          {/* Right Column: Copy */}
          <div className="space-y-6">
            <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">Our Heritage</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white font-playfair leading-tight">
              A Symphony of Taste, <br />
              <span className="text-gold-gradient">Crafted With Passion</span>
            </h2>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              At Filfora, we believe that culinary excellence lies in the details. Every recipe is rooted in tradition, yet elevated with modern creativity. From handpicked organic spices to perfectly cooked tender meats, our dishes offer a premium taste journey.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex gap-3">
                <CheckCircle2 className="text-brand-gold flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-playfair text-white text-lg font-semibold">Hygienic Kitchen</h4>
                  <p className="text-xs text-gray-500">100% clean and sanitized cooking spaces</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="text-brand-gold flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-playfair text-white text-lg font-semibold">Fresh Ingredients</h4>
                  <p className="text-xs text-gray-500">Locally sourced organic farm produce</p>
                </div>
              </div>
            </div>
            <div className="pt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-brand-gold hover:text-white font-semibold uppercase tracking-wider text-sm transition-colors group"
              >
                Learn More About Us <ArrowRight size={16} className="transform group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED / SIGNATURE DISHES */}
      <section className="py-24 bg-brand-black/90 px-4 sm:px-6 lg:px-8 border-y border-brand-gold/5">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">Chef's Specials</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white font-playfair">
              Signature <span className="text-gold-gradient">Dishes</span>
            </h2>
            <p className="max-w-xl mx-auto text-gray-400 text-sm">
              Explore the crowd favorites and culinary masterpieces crafted by our head chefs, featuring rich aromas and distinct flavors.
            </p>
          </div>

          {loading ? (
            <div className="text-center text-brand-gold font-poppins">Loading menu items...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredItems.map((item) => (
                <FoodCard key={item.id} item={item} />
              ))}
            </div>
          )}

          <div className="text-center pt-8">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-brand-maroon border border-brand-gold text-brand-cream hover:text-white px-8 py-3.5 rounded-full uppercase tracking-wider text-sm font-semibold transition-all duration-300"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE FILFORA */}
      <section className="py-24 bg-brand-black px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">Why Filfora</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white font-playfair">
              A Premium <span className="text-gold-gradient">Dining Experience</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="glass-card p-8 rounded-2xl text-center space-y-4 flex flex-col items-center">
              <div className="bg-brand-maroon/20 p-4 rounded-full text-brand-gold border border-brand-gold/10">
                <Award size={36} />
              </div>
              <h3 className="font-playfair text-xl font-semibold text-white">Award-Winning Chefs</h3>
              <p className="font-poppins text-sm text-gray-400 leading-relaxed">
                Our culinary team consists of master chefs with decades of experience in Michelin-level presentation and cooking.
              </p>
            </div>
            {/* Card 2 */}
            <div className="glass-card p-8 rounded-2xl text-center space-y-4 flex flex-col items-center">
              <div className="bg-brand-maroon/20 p-4 rounded-full text-brand-gold border border-brand-gold/10">
                <Compass size={36} />
              </div>
              <h3 className="font-playfair text-xl font-semibold text-white">Exquisite Ambience</h3>
              <p className="font-poppins text-sm text-gray-400 leading-relaxed">
                Enjoy fine dining in a beautifully lit, premium space designed with luxurious dark wood and gold accents.
              </p>
            </div>
            {/* Card 3 */}
            <div className="glass-card p-8 rounded-2xl text-center space-y-4 flex flex-col items-center">
              <div className="bg-brand-maroon/20 p-4 rounded-full text-brand-gold border border-brand-gold/10">
                <Heart size={36} />
              </div>
              <h3 className="font-playfair text-xl font-semibold text-white">True Hospitality</h3>
              <p className="font-poppins text-sm text-gray-400 leading-relaxed">
                Our hospitality centers around personal care, prompt reservation response, and catering to all special dine-in requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CUSTOMER REVIEWS SLIDER */}
      <section className="py-24 bg-brand-black/90 px-4 sm:px-6 lg:px-8 border-t border-brand-gold/5">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">Testimonials</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white font-playfair">
              What Our <span className="text-gold-gradient">Guests Say</span>
            </h2>
          </div>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={true}
            className="w-full pb-14"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="glass-card p-10 rounded-2xl text-center space-y-6 max-w-3xl mx-auto relative">
                  <div className="flex justify-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={18} className="text-brand-gold fill-brand-gold" />
                    ))}
                  </div>
                  <p className="font-playfair text-lg italic text-gray-300 leading-relaxed">
                    "{review.comment}"
                  </p>
                  <div>
                    <h4 className="font-poppins font-semibold text-white tracking-wide uppercase text-sm">
                      {review.name}
                    </h4>
                    <span className="text-xs text-brand-gold uppercase tracking-widest">Verified Customer</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* 6. BOOK TABLE FORM EMBED */}
      <section className="py-24 bg-brand-black px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          {/* Form Banner */}
          <div className="relative p-10 bg-brand-maroon/20 flex flex-col justify-between border-r border-brand-gold/10">
            <div className="absolute inset-0 -z-10">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80"
                alt="Tables setup"
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-brand-black/40" />
            </div>
            <div className="space-y-4">
              <span className="text-brand-gold uppercase tracking-widest text-xs font-bold">Dine with us</span>
              <h3 className="font-playfair text-3xl sm:text-4xl font-bold text-white">Book a Table</h3>
              <p className="font-poppins text-sm text-gray-400 leading-relaxed">
                Reservations are highly recommended, especially for weekend dining and special events. Get instant confirmations via Email and WhatsApp.
              </p>
            </div>
            <div className="space-y-2 text-sm text-gray-400 font-poppins pt-8 lg:pt-0">
              <p>📍 18A, Sultania Rd, BDA Colony, Bhopal, Madhya Pradesh 462001</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ reservation@filfora.com</p>
            </div>
          </div>

          {/* Form link teaser */}
          <div className="p-10 flex flex-col justify-center items-center text-center space-y-6">
            <h4 className="font-playfair text-2xl font-bold text-white">Reserve in 60 Seconds</h4>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Fill out our simple digital reservation form. Specify the number of guests, pick a date/time, and add any special requests (e.g. high chair, anniversary).
            </p>
            <Link
              to="/reservations"
              className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold/80 text-brand-black px-8 py-3.5 rounded-full font-poppins font-semibold uppercase tracking-wider text-sm shadow transition-all duration-300"
            >
              Book My Table Now
            </Link>
          </div>
        </div>
      </section>

      {/* 7. GOOGLE MAPS & CONTACT DETAILS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-brand-gold/10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Details Column */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-between border border-brand-gold/10 space-y-6">
            <div className="space-y-2">
              <span className="text-brand-gold uppercase tracking-widest text-xs font-bold font-poppins">Find Us</span>
              <h3 className="font-playfair text-3xl font-bold text-white">Contact & Hours</h3>
            </div>
            
            <div className="space-y-4 font-poppins text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <span className="text-brand-gold text-base mt-0.5">📍</span>
                <div>
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Address</h4>
                  <p className="mt-0.5 text-gray-400">18A, Sultania Rd, BDA Colony, Bhopal, Madhya Pradesh 462001</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-brand-gold text-base mt-0.5">📞</span>
                <div>
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Phone</h4>
                  <a href="tel:+919876543210" className="mt-0.5 block text-gray-400 hover:text-brand-gold transition-colors">+91 98765 43210</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-brand-gold text-base mt-0.5">✉️</span>
                <div>
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Email</h4>
                  <a href="mailto:info@filfora.com" className="mt-0.5 block text-gray-400 hover:text-brand-gold transition-colors">info@filfora.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-brand-gold text-base mt-0.5">🕒</span>
                <div>
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Opening Hours</h4>
                  <p className="mt-0.5 text-gray-400">Mon - Fri: 12:00 PM - 11:00 PM</p>
                  <p className="text-gray-400 font-medium">Sat - Sun: 11:00 AM - 12:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-2 h-[350px] lg:h-auto min-h-[350px] rounded-3xl overflow-hidden border border-brand-gold/10">
            <iframe
              src="https://maps.google.com/maps?q=Filfora%20Restaurant,%20Kohefiza,%20Bhopal&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map location of Filfora Restaurant, Bhopal"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
