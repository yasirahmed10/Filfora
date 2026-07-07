import React, { useEffect, useState } from "react";
import { Search, Filter, HelpCircle, UtensilsCrossed } from "lucide-react";
import FoodCard from "../components/FoodCard";

export default function Menu() {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filtering State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [dietFilter, setDietFilter] = useState("all"); // all, veg, non-veg
  const [bestsellerOnly, setBestsellerOnly] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const catRes = await fetch(`${API_URL}/menu/categories`);
        const catData = await catRes.json();
        setCategories(catData);

        const itemsRes = await fetch(`${API_URL}/menu/items`);
        const itemsData = await itemsRes.json();
        setMenuItems(itemsData);
        setFilteredItems(itemsData);
      } catch (err) {
        console.error("Error loading menu data:", err);
        // Fallback static data
        const fallbackCats = [
          { id: 1, name: "Starters", slug: "starters" },
          { id: 2, name: "Tandoor Specials", slug: "tandoor" },
          { id: 3, name: "Biryani & Rice", slug: "biryani" },
          { id: 4, name: "Pizza & Burgers", slug: "pizza-burgers" },
          { id: 5, name: "Desserts", slug: "desserts" },
          { id: 6, name: "Beverages", slug: "beverages" }
        ];
        setCategories(fallbackCats);

        const fallbackItems = [
          {
            id: 1,
            category_id: 1,
            name: "Crispy Chilli Babycorn",
            price: 280.0,
            is_veg: true,
            is_non_veg: false,
            is_bestseller: true,
            spice_level: 2,
            image_url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
            description: "Crisp babycorn tossed in a spicy, tangy Indo-Chinese sauce with onions and bell peppers.",
            is_available: true
          },
          {
            id: 2,
            category_id: 1,
            name: "Golden Fried Prawns",
            price: 420.0,
            is_veg: false,
            is_non_veg: true,
            is_bestseller: false,
            spice_level: 1,
            image_url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
            description: "Jumbo prawns butterflied, crumbed in panko, and deep fried to golden perfection. Served with sweet chilli dip.",
            is_available: true
          },
          {
            id: 3,
            category_id: 2,
            name: "Paneer Tikka Multani",
            price: 340.0,
            is_veg: true,
            is_non_veg: false,
            is_bestseller: true,
            spice_level: 1,
            image_url: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
            description: "Cottage cheese cubes marinated in a rich cream, cashew, and herb mixture, skewered with bell peppers and roasted in the clay tandoor.",
            is_available: true
          },
          {
            id: 4,
            category_id: 2,
            name: "Tandoori Chicken Lal Qila",
            price: 380.0,
            is_veg: false,
            is_non_veg: true,
            is_bestseller: true,
            spice_level: 3,
            image_url: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
            description: "Half chicken marinated in yogurt, Kashmiri red chillies, and secret spice blend, roasted in charcoal embers.",
            is_available: true
          },
          {
            id: 5,
            category_id: 3,
            name: "Filfora Signature Mutton Biryani",
            price: 480.0,
            is_veg: false,
            is_non_veg: true,
            is_bestseller: true,
            spice_level: 2,
            image_url: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
            description: "Tender pieces of goat meat slow-cooked with basmati rice, saffron, clarified butter, and choice spices. True Lucknow style dumpukht.",
            is_available: true
          },
          {
            id: 6,
            category_id: 4,
            name: "Artisanal Margherita Pizza",
            price: 360.0,
            is_veg: true,
            is_non_veg: false,
            is_bestseller: false,
            spice_level: 0,
            image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
            description: "Fresh hand-stretched sourdough, organic San Marzano tomato sauce, fresh buffalo mozzarella, fresh basil, and extra virgin olive oil.",
            is_available: true
          },
          {
            id: 7,
            category_id: 5,
            name: "Gajar ka Halwa & Vanilla Gelato",
            price: 180.0,
            is_veg: true,
            is_non_veg: false,
            is_bestseller: true,
            spice_level: 0,
            image_url: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
            description: "Warm, slow-cooked grated carrot pudding cooked with whole milk, ghee, and dry fruit, served with a scoop of premium vanilla bean gelato.",
            is_available: true
          },
          {
            id: 8,
            category_id: 6,
            name: "Royal Saffron Lassi",
            price: 120.0,
            is_veg: true,
            is_non_veg: false,
            is_bestseller: false,
            spice_level: 0,
            image_url: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
            description: "Thick, churned yogurt sweetened and flavored with saffron strands, cardamom, and garnished with chopped pistachios.",
            is_available: true
          }
        ];
        setMenuItems(fallbackItems);
        setFilteredItems(fallbackItems);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  // Apply filters whenever states change
  useEffect(() => {
    let result = [...menuItems];

    // 1. Search filter
    if (searchTerm.trim() !== "") {
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // 2. Category filter
    if (selectedCategory !== "all") {
      result = result.filter((item) => item.category_id === parseInt(selectedCategory));
    }

    // 3. Diet filter
    if (dietFilter === "veg") {
      result = result.filter((item) => item.is_veg === true);
    } else if (dietFilter === "non-veg") {
      result = result.filter((item) => item.is_veg === false);
    }

    // 4. Bestseller filter
    if (bestsellerOnly) {
      result = result.filter((item) => item.is_bestseller === true);
    }

    setFilteredItems(result);
  }, [searchTerm, selectedCategory, dietFilter, bestsellerOnly, menuItems]);

  return (
    <div id="menu-page" className="pt-24 min-h-screen bg-brand-black w-full pb-20">
      {/* Header Banner */}
      <section className="relative py-16 bg-brand-black flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80"
            alt="Delicious platter header"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-brand-black/60" />
        </div>
        <div className="relative z-10 space-y-3">
          <h1 className="text-4xl sm:text-6xl font-bold text-white font-playfair uppercase tracking-wider">
            Signature <span className="text-gold-gradient">Menu</span>
          </h1>
          <p className="text-brand-gold font-poppins uppercase tracking-widest text-xs">
            Embark on a Culinary Masterpiece
          </p>
        </div>
      </section>

      {/* Main Filter & Grid Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8">
        
        {/* Filters Controls */}
        <div className="glass-card p-6 rounded-2xl flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          
          {/* Search Input */}
          <div className="relative flex-grow max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 pointer-events-none">
              <Search size={18} />
            </span>
            <input
              type="text"
              id="menu-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for delicious dishes..."
              className="w-full pl-11 pr-4 py-3 bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none rounded-xl text-sm font-poppins placeholder-gray-500 transition-colors"
            />
          </div>

          {/* Quick Dietary Filters & Switch */}
          <div className="flex flex-wrap items-center gap-4">
            
            {/* Diet Dropdowns */}
            <div className="flex gap-2">
              <button
                id="diet-filter-all"
                onClick={() => setDietFilter("all")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider font-poppins transition-colors ${
                  dietFilter === "all"
                    ? "bg-brand-gold text-brand-black"
                    : "bg-brand-lightGray text-brand-cream border border-brand-gold/10 hover:border-brand-gold/40"
                }`}
              >
                All
              </button>
              <button
                id="diet-filter-veg"
                onClick={() => setDietFilter("veg")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider font-poppins transition-colors ${
                  dietFilter === "veg"
                    ? "bg-green-600 text-white"
                    : "bg-brand-lightGray text-brand-cream border border-brand-gold/10 hover:border-brand-gold/40"
                }`}
              >
                Veg Only
              </button>
              <button
                id="diet-filter-nonveg"
                onClick={() => setDietFilter("non-veg")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider font-poppins transition-colors ${
                  dietFilter === "non-veg"
                    ? "bg-red-700 text-white"
                    : "bg-brand-lightGray text-brand-cream border border-brand-gold/10 hover:border-brand-gold/40"
                }`}
              >
                Non-Veg Only
              </button>
            </div>

            {/* Bestseller Toggle */}
            <label className="flex items-center gap-2 cursor-pointer font-poppins text-xs text-brand-cream select-none">
              <input
                type="checkbox"
                id="bestseller-toggle"
                checked={bestsellerOnly}
                onChange={(e) => setBestsellerOnly(e.target.checked)}
                className="rounded border-brand-gold/30 text-brand-gold focus:ring-brand-gold/30 bg-brand-black h-4 w-4"
              />
              Bestseller Only
            </label>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto gap-3 pb-3 scrollbar-thin scrollbar-thumb-brand-gold/50">
          <button
            id="cat-tab-all"
            onClick={() => setSelectedCategory("all")}
            className={`flex-shrink-0 px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-widest font-poppins transition-all duration-200 ${
              selectedCategory === "all"
                ? "bg-brand-maroon text-white shadow-md gold-glow"
                : "bg-brand-gray text-brand-cream hover:bg-brand-lightGray"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`cat-tab-${cat.slug}`}
              onClick={() => setSelectedCategory(cat.id.toString())}
              className={`flex-shrink-0 px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-widest font-poppins transition-all duration-200 ${
                selectedCategory === cat.id.toString()
                  ? "bg-brand-maroon text-white shadow-md gold-glow"
                  : "bg-brand-gray text-brand-cream hover:bg-brand-lightGray"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {loading ? (
          <div className="flex flex-col items-center py-20 gap-4 text-brand-gold">
            <UtensilsCrossed size={48} className="animate-spin" />
            <p className="font-poppins text-sm tracking-wider uppercase">Loading delicious creations...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-2xl space-y-3">
            <HelpCircle size={48} className="mx-auto text-brand-gold/50" />
            <h3 className="font-playfair text-xl text-white font-semibold">No items match your criteria</h3>
            <p className="font-poppins text-xs text-gray-500 max-w-xs mx-auto">
              Try adjusting your search queries or category filters to find the perfect meal.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
