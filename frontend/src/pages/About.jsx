import React from "react";
import { Check } from "lucide-react";

export default function About() {
  return (
    <div id="about-page" className="pt-24 w-full">
      {/* Page Header */}
      <section className="relative py-20 bg-brand-black flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80"
            alt="Dining hall background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-brand-black/60" />
        </div>
        <div className="relative z-10 space-y-3">
          <h1 className="text-4xl sm:text-6xl font-bold text-white font-playfair uppercase tracking-wider">
            Our <span className="text-gold-gradient">Story</span>
          </h1>
          <p className="text-brand-gold font-poppins uppercase tracking-widest text-xs sm:text-sm">
            Elegance, Passion, and Culinary Mastery
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-brand-black px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          
          {/* Heritage Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">The Heritage</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-playfair">
                How Filfora Came To Be
              </h2>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                Founded with a dream to redefine fine dining, Filfora Restaurant started in New Delhi with a simple philosophy: honor the authenticity of traditional spices while experimenting with contemporary techniques.
              </p>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                Our name reflects the convergence of abundance and flavor. From the very beginning, we focused on procuring premium grains, age-old stone-ground spices, and pasture-raised meats. Today, Filfora stands as a beacon of culinary integrity and luxurious taste.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80"
                alt="Chef preparing dish in pan"
                className="w-full h-96 object-cover rounded-3xl gold-border shadow-2xl"
              />
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-10 rounded-2xl space-y-4">
              <span className="text-brand-gold font-playfair text-xl italic font-bold">Our Vision</span>
              <p className="text-gray-400 text-sm leading-relaxed">
                To be the global benchmark of premium Indian hospitality, where flavor meets luxury, creating timeless culinary milestones for guests from all walks of life.
              </p>
            </div>
            <div className="glass-card p-10 rounded-2xl space-y-4">
              <span className="text-brand-gold font-playfair text-xl italic font-bold">Our Mission</span>
              <p className="text-gray-400 text-sm leading-relaxed">
                To source fresh, organic ingredients, maintain 100% kitchen safety and hygiene protocols, and deliver an unforgettable experience that feeds both the body and the soul.
              </p>
            </div>
          </div>

          {/* Kitchen details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
                alt="Hygienic prep area"
                className="w-full h-96 object-cover rounded-3xl gold-border shadow-2xl"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">Kitchen Protocol</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-playfair">
                Hygienic Cooking & Fresh Ingredients
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                We believe health and taste go hand-in-hand. That is why our kitchens adhere to strict international food safety practices. 
              </p>
              <ul className="space-y-3 font-poppins text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-brand-gold" /> Daily sanitization of kitchen surfaces and utensils
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-brand-gold" /> Pasture-raised meats and seafood sourced every morning
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-brand-gold" /> Zero artificial food colorings or additives
                </li>
                <li className="flex items-center gap-2">
                  <Check size={18} className="text-brand-gold" /> Temperature-controlled storage for spice conservation
                </li>
              </ul>
            </div>
          </div>

          {/* Meet our Chefs */}
          <div className="space-y-12">
            <div className="text-center space-y-3">
              <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">The Masters</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-playfair">
                Meet Our Culinary Artists
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Chef 1 */}
              <div className="glass-card rounded-2xl overflow-hidden text-center group">
                <div className="h-80 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=500&q=80"
                    alt="Head Chef"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-playfair text-xl font-semibold text-white">Chef Kabir Malhotra</h4>
                  <span className="text-xs text-brand-gold uppercase tracking-widest block mt-1">Head of Culinary Arts</span>
                  <p className="text-xs text-gray-500 mt-3 font-poppins">
                    Malhotra holds 15+ years in royal Awadhi kitchens, crafting the aromatic biryanis.
                  </p>
                </div>
              </div>
              {/* Chef 2 */}
              <div className="glass-card rounded-2xl overflow-hidden text-center group">
                <div className="h-80 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=500&q=80"
                    alt="Sous Chef"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-playfair text-xl font-semibold text-white">Chef Devendra Joshi</h4>
                  <span className="text-xs text-brand-gold uppercase tracking-widest block mt-1">Clay Oven Master</span>
                  <p className="text-xs text-gray-500 mt-3 font-poppins">
                    Joshi specializes in charcoal heating, baking our signature breads and tikkas.
                  </p>
                </div>
              </div>
              {/* Chef 3 */}
              <div className="glass-card rounded-2xl overflow-hidden text-center group">
                <div className="h-80 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=500&q=80"
                    alt="Patissier"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-playfair text-xl font-semibold text-white">Chef Shalini Nair</h4>
                  <span className="text-xs text-brand-gold uppercase tracking-widest block mt-1">Pastry Specialist</span>
                  <p className="text-xs text-gray-500 mt-3 font-poppins">
                    Nair creates contemporary dessert fusions incorporating local elements.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
