import React from "react";
import { Star, Flame } from "lucide-react";

export default function FoodCard({ item }) {
  // Render spice levels
  const renderSpice = (level) => {
    if (!level) return null;
    return (
      <div className="flex items-center gap-0.5" title={`Spice Level: ${level}/3`}>
        {[...Array(level)].map((_, i) => (
          <Flame key={i} size={14} className="text-red-500 fill-red-500" />
        ))}
      </div>
    );
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden shadow-lg flex flex-col h-full group">
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden bg-brand-lightGray">
        <img
          src={item.image_url || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {item.is_bestseller && (
            <span className="flex items-center gap-1 bg-brand-gold text-brand-black text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
              <Star size={12} fill="currentColor" /> Bestseller
            </span>
          )}
          {item.is_veg ? (
            <span className="bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow w-fit">
              Veg
            </span>
          ) : (
            <span className="bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow w-fit">
              Non-Veg
            </span>
          )}
        </div>

        {/* Spice indicator on image overlay bottom-right */}
        {item.spice_level > 0 && (
          <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md">
            {renderSpice(item.spice_level)}
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="space-y-2">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-playfair text-xl font-semibold text-brand-cream group-hover:text-brand-gold transition-colors">
              {item.name}
            </h3>
            <span className="font-poppins text-lg font-bold text-brand-gold whitespace-nowrap">
              ₹{item.price}
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
