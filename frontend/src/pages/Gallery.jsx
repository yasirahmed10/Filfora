import React, { useEffect, useState } from "react";
import { Image as ImageIcon, Video } from "lucide-react";

export default function Gallery() {
  const [galleryItems, setGalleryItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState("all");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  const filters = [
    { name: "All", value: "all" },
    { name: "Food", value: "food" },
    { name: "Interior", value: "interior" },
    { name: "Outdoor Seating", value: "seating" },
    { name: "Events", value: "events" }
  ];

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(`${API_URL}/gallery`);
        const data = await res.json();
        setGalleryItems(data);
        setFilteredItems(data);
      } catch (err) {
        console.error("Error loading gallery:", err);
        // Fallbacks
        const fallbackGallery = [
          {
            id: 1,
            title: "Chef's Signature plating",
            category: "food",
            media_url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
            media_type: "image"
          },
          {
            id: 2,
            title: "Rustic Clay Oven Naan",
            category: "food",
            media_url: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
            media_type: "image"
          },
          {
            id: 3,
            title: "Private Lounge Seating",
            category: "interior",
            media_url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
            media_type: "image"
          },
          {
            id: 4,
            title: "Golden Hour Terrace dining",
            category: "seating",
            media_url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
            media_type: "image"
          },
          {
            id: 5,
            title: "Special Birthday Setup",
            category: "events",
            media_url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
            media_type: "image"
          },
          {
            id: 6,
            title: "Cozy Booth Seating",
            category: "interior",
            media_url: "https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=800&q=80",
            media_type: "image"
          }
        ];
        setGalleryItems(fallbackGallery);
        setFilteredItems(fallbackGallery);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  useEffect(() => {
    if (selectedFilter === "all") {
      setFilteredItems(galleryItems);
    } else {
      setFilteredItems(galleryItems.filter((item) => item.category === selectedFilter));
    }
  }, [selectedFilter, galleryItems]);

  return (
    <div id="gallery-page" className="pt-24 min-h-screen bg-brand-black w-full pb-20">
      {/* Page Header */}
      <section className="relative py-16 bg-brand-black flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=1920&q=80"
            alt="Interior look"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-brand-black/60" />
        </div>
        <div className="relative z-10 space-y-3">
          <h1 className="text-4xl sm:text-6xl font-bold text-white font-playfair uppercase tracking-wider">
            Photo <span className="text-gold-gradient">Gallery</span>
          </h1>
          <p className="text-brand-gold font-poppins uppercase tracking-widest text-xs">
            A Glimpse into Our Premium Ambiance
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        <div className="flex justify-center flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter.value}
              id={`gallery-filter-${filter.value}`}
              onClick={() => setSelectedFilter(filter.value)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest font-poppins transition-colors ${
                selectedFilter === filter.value
                  ? "bg-brand-gold text-brand-black gold-glow"
                  : "bg-brand-gray text-brand-cream border border-brand-gold/10 hover:border-brand-gold/45"
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="text-center text-brand-gold font-poppins py-20">Loading luxury visuals...</div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <ImageIcon size={48} className="mx-auto opacity-30 mb-2" />
            <p>No gallery items found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="relative group overflow-hidden rounded-2xl gold-border shadow-md h-72 bg-brand-lightGray"
              >
                {item.media_type === "video" ? (
                  <video
                    src={item.media_url}
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={item.media_url}
                    alt={item.title || "Gallery Item"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                )}
                {/* Overlay Text */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h4 className="font-playfair text-white text-lg font-semibold">{item.title || "Filfora Hospitality"}</h4>
                  <span className="text-brand-gold text-xs uppercase tracking-widest mt-1 font-poppins">
                    {item.category}
                  </span>
                  {item.media_type === "video" && (
                    <span className="absolute top-4 right-4 bg-brand-maroon text-white p-2 rounded-full">
                      <Video size={16} />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
