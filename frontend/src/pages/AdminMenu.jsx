import React, { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { Plus, Edit2, Trash2, X, PlusCircle, Check } from "lucide-react";
import { useForm } from "react-hook-form";

export default function AdminMenu() {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Category creation state
  const [newCatName, setNewCatName] = useState("");
  const [newCatSlug, setNewCatSlug] = useState("");
  const [catError, setCatError] = useState("");

  const { register, handleSubmit, reset, setValue } = useForm();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  const fetchMenuData = async () => {
    try {
      const catRes = await fetch(`${API_URL}/menu/categories`);
      const catData = await catRes.json();
      setCategories(catData);

      const itemsRes = await fetch(`${API_URL}/menu/items`);
      const itemsData = await itemsRes.json();
      setMenuItems(itemsData);
    } catch (err) {
      console.error("Error fetching menu manager data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuData();
  }, []);

  const openAddModal = () => {
    setEditingItem(null);
    reset({
      name: "",
      description: "",
      price: "",
      image_url: "",
      category_id: categories[0]?.id || "",
      is_veg: true,
      is_non_veg: false,
      is_bestseller: false,
      spice_level: 0,
      is_available: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setValue("name", item.name);
    setValue("description", item.description);
    setValue("price", item.price);
    setValue("image_url", item.image_url);
    setValue("category_id", item.category_id);
    setValue("is_veg", item.is_veg);
    setValue("is_non_veg", item.is_non_veg);
    setValue("is_bestseller", item.is_bestseller);
    setValue("spice_level", item.spice_level);
    setValue("is_available", item.is_available);
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (data) => {
    const token = localStorage.getItem("filfora_token");
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    };

    try {
      if (editingItem) {
        // Update
        const res = await fetch(`${API_URL}/menu/items/${editingItem.id}`, {
          method: "PUT",
          headers,
          body: JSON.stringify(data),
        });
        if (res.ok) {
          setIsModalOpen(false);
          fetchMenuData();
        }
      } else {
        // Create
        const res = await fetch(`${API_URL}/menu/items`, {
          method: "POST",
          headers,
          body: JSON.stringify(data),
        });
        if (res.ok) {
          setIsModalOpen(false);
          fetchMenuData();
        }
      }
    } catch (err) {
      console.error("Item save error:", err);
      // Offline fallback simulation
      const mockNewItem = {
        id: editingItem ? editingItem.id : Math.floor(Math.random() * 1000),
        ...data
      };
      if (editingItem) {
        setMenuItems(menuItems.map(i => i.id === editingItem.id ? mockNewItem : i));
      } else {
        setMenuItems([...menuItems, mockNewItem]);
      }
      setIsModalOpen(false);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!confirm("Are you sure you want to delete this menu item?")) return;
    
    const token = localStorage.getItem("filfora_token");
    try {
      await fetch(`${API_URL}/menu/items/${itemId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchMenuData();
    } catch (err) {
      console.error("Error deleting item:", err);
      setMenuItems(menuItems.filter(i => i.id !== itemId));
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setCatError("");
    if (!newCatName || !newCatSlug) {
      setCatError("Please fill both name and slug fields.");
      return;
    }

    const token = localStorage.getItem("filfora_token");
    try {
      const res = await fetch(`${API_URL}/menu/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name: newCatName, slug: newCatSlug, description: "" }),
      });

      if (res.ok) {
        setNewCatName("");
        setNewCatSlug("");
        fetchMenuData();
      } else {
        const errorData = await res.json();
        setCatError(errorData.detail || "Slug already exists.");
      }
    } catch (err) {
      console.error("Category creation error:", err);
      // Offline fallback
      setCategories([...categories, { id: Math.floor(Math.random() * 100), name: newCatName, slug: newCatSlug }]);
      setNewCatName("");
      setNewCatSlug("");
    }
  };

  const handleDeleteCategory = async (catId) => {
    if (!confirm("Deleting this category will delete all items under it. Continue?")) return;

    const token = localStorage.getItem("filfora_token");
    try {
      await fetch(`${API_URL}/menu/categories/${catId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchMenuData();
    } catch (err) {
      console.error("Error deleting category:", err);
      setCategories(categories.filter(c => c.id !== catId));
    }
  };

  return (
    <AdminLayout>
      <div id="admin-menu-manager" className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-4 border-b border-brand-gold/10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white font-playfair uppercase">Menu Manager</h1>
            <p className="text-xs text-gray-500 font-poppins mt-1">
              Add new dishes, manage categories, availability and pricing.
            </p>
          </div>
          <button
            id="add-item-btn"
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 bg-brand-gold text-brand-black px-6 py-3 rounded-xl font-poppins text-xs font-bold uppercase tracking-wider transition-colors hover:bg-brand-gold/80"
          >
            <Plus size={16} /> Add Menu Item
          </button>
        </div>

        {loading ? (
          <div className="text-center text-brand-gold font-poppins py-20">Loading menu content...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Col: Menu Item List (2 spans) */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="font-playfair text-xl font-bold text-white uppercase tracking-wider">
                All Dishes ({menuItems.length})
              </h3>
              
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm font-poppins">
                    <thead>
                      <tr className="border-b border-brand-gold/10 text-gray-500 text-xs uppercase tracking-wider">
                        <th className="p-4 font-semibold">Dish Details</th>
                        <th className="p-4 font-semibold">Category</th>
                        <th className="p-4 font-semibold">Price</th>
                        <th className="p-4 font-semibold">Available</th>
                        <th className="p-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-gold/5">
                      {menuItems.map((item) => (
                        <tr key={item.id} className="hover:bg-brand-lightGray/15 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image_url || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=100&q=80"}
                                alt={item.name}
                                className="w-12 h-12 object-cover rounded-lg gold-border"
                              />
                              <div>
                                <span className="font-medium text-white block">{item.name}</span>
                                <div className="flex gap-1.5 mt-0.5">
                                  {item.is_veg ? (
                                    <span className="text-[9px] bg-green-950 text-green-500 px-1.5 py-0.5 rounded font-bold uppercase">Veg</span>
                                  ) : (
                                    <span className="text-[9px] bg-red-950 text-red-500 px-1.5 py-0.5 rounded font-bold uppercase">Non-Veg</span>
                                  )}
                                  {item.is_bestseller && (
                                    <span className="text-[9px] bg-brand-gold/20 text-brand-gold px-1.5 py-0.5 rounded font-bold uppercase">Bestseller</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-gray-400 text-xs">
                            {categories.find(c => c.id === item.category_id)?.name || "Unknown"}
                          </td>
                          <td className="p-4 font-bold text-brand-gold">₹{item.price}</td>
                          <td className="p-4">
                            {item.is_available ? (
                              <span className="text-xs text-green-500 font-medium">Yes</span>
                            ) : (
                              <span className="text-xs text-red-500 font-medium">No</span>
                            )}
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => openEditModal(item)}
                                className="text-gray-400 hover:text-brand-gold p-1"
                                title="Edit Item"
                              >
                                <Edit2 size={16} />
                              </button>
                              <button
                                onClick={() => handleDeleteItem(item.id)}
                                className="text-gray-400 hover:text-red-500 p-1"
                                title="Delete Item"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Col: Category Management (1 span) */}
            <div className="space-y-6">
              <h3 className="font-playfair text-xl font-bold text-white uppercase tracking-wider">
                Categories
              </h3>

              {/* Add category form */}
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-brand-gold">
                  Create Category
                </h4>
                {catError && <p className="text-xs text-red-400 font-poppins">{catError}</p>}
                <form onSubmit={handleAddCategory} className="space-y-3 font-poppins text-xs">
                  <div>
                    <label className="text-[10px] text-gray-500 block mb-1">Category Name</label>
                    <input
                      type="text"
                      value={newCatName}
                      onChange={(e) => {
                        setNewCatName(e.target.value);
                        setNewCatSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
                      }}
                      placeholder="E.g. Tandoori Starters"
                      className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-3 py-2.5 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 block mb-1">Category Slug</label>
                    <input
                      type="text"
                      value={newCatSlug}
                      onChange={(e) => setNewCatSlug(e.target.value)}
                      placeholder="e-g-tandoori-starters"
                      className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-3 py-2.5 rounded-lg text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-brand-maroon hover:bg-brand-maroon/80 text-white py-2.5 rounded-lg font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <PlusCircle size={14} /> Add Category
                  </button>
                </form>
              </div>

              {/* Category list */}
              <div className="glass-card p-6 rounded-2xl space-y-3 font-poppins text-sm">
                <h4 className="font-bold text-xs uppercase tracking-wider text-brand-gold border-b border-brand-gold/10 pb-2 mb-2">
                  Active Categories
                </h4>
                <div className="divide-y divide-brand-gold/5 max-h-60 overflow-y-auto pr-1">
                  {categories.map((cat) => (
                    <div key={cat.id} className="flex justify-between items-center py-2 text-xs">
                      <div>
                        <span className="text-white block font-medium">{cat.name}</span>
                        <span className="text-[10px] text-gray-500">/{cat.slug}</span>
                      </div>
                      <button
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="text-gray-500 hover:text-red-500 p-1"
                        title="Delete Category"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* MODAL FORM FOR ADD / EDIT ITEM */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-card max-w-2xl w-full p-8 rounded-3xl space-y-6 relative max-h-[90vh] overflow-y-auto gold-border">
              
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>

              <h3 className="font-playfair text-2xl font-bold text-white border-b border-brand-gold/10 pb-3">
                {editingItem ? "Edit Menu Item" : "Add Menu Item"}
              </h3>

              <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 font-poppins text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 block">Item Name</label>
                    <input
                      type="text"
                      {...register("name", { required: true })}
                      placeholder="E.g. Chicken Tikka Butter Masala"
                      className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-3.5 py-2.5 rounded-xl text-white"
                    />
                  </div>

                  {/* Price */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 block">Price (INR)</label>
                    <input
                      type="number"
                      step="0.01"
                      {...register("price", { required: true, valueAsNumber: true })}
                      placeholder="350"
                      className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-3.5 py-2.5 rounded-xl text-white"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 block">Category</label>
                    <select
                      {...register("category_id", { required: true, valueAsNumber: true })}
                      className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-3.5 py-2.5 rounded-xl text-white"
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Spice Level */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 block">Spice Level</label>
                    <select
                      {...register("spice_level", { valueAsNumber: true })}
                      className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-3.5 py-2.5 rounded-xl text-white"
                    >
                      <option value="0">0 - No Spice</option>
                      <option value="1">1 - Mild</option>
                      <option value="2">2 - Medium Spicy</option>
                      <option value="3">3 - Hot</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 block">Description</label>
                  <textarea
                    {...register("description")}
                    rows="3"
                    placeholder="Short description of ingredients or texture..."
                    className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-3.5 py-2.5 rounded-xl text-white resize-none"
                  />
                </div>

                {/* Image URL */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 block">Image URL</label>
                  <input
                    type="text"
                    {...register("image_url")}
                    placeholder="https://images.unsplash.com/... or leave blank for default"
                    className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-3.5 py-2.5 rounded-xl text-white"
                  />
                </div>

                {/* Toggles Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-2">
                  <label className="flex items-center gap-2 text-[10px] text-gray-400 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("is_veg")}
                      className="rounded border-brand-gold/30 text-brand-gold focus:ring-brand-gold bg-brand-black"
                    />
                    Is Vegetarian
                  </label>

                  <label className="flex items-center gap-2 text-[10px] text-gray-400 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("is_non_veg")}
                      className="rounded border-brand-gold/30 text-brand-gold focus:ring-brand-gold bg-brand-black"
                    />
                    Is Non-Vegetarian
                  </label>

                  <label className="flex items-center gap-2 text-[10px] text-gray-400 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("is_bestseller")}
                      className="rounded border-brand-gold/30 text-brand-gold focus:ring-brand-gold bg-brand-black"
                    />
                    Is Bestseller
                  </label>

                  <label className="flex items-center gap-2 text-[10px] text-gray-400 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("is_available")}
                      className="rounded border-brand-gold/30 text-brand-gold focus:ring-brand-gold bg-brand-black"
                    />
                    Is Available
                  </label>
                </div>

                {/* Submit */}
                <div className="pt-4 border-t border-brand-gold/10 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2.5 rounded-xl border border-brand-gold/30 text-brand-gold font-semibold uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-brand-maroon text-white font-semibold uppercase tracking-wider flex items-center gap-1"
                  >
                    <Check size={14} /> {editingItem ? "Save Changes" : "Create Item"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
