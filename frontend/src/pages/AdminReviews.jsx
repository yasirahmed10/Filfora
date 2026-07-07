import React, { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { Check, Star, Trash2, X, AlertCircle } from "lucide-react";

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  const fetchReviews = async () => {
    const token = localStorage.getItem("filfora_token");
    try {
      const res = await fetch(`${API_URL}/reviews/admin`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.error("Error fetching reviews list for admin:", err);
      // Offline fallback
      setReviews([
        { id: 1, name: "Ananya Sharma", rating: 5, comment: "Absolutely outstanding! The Mutton Biryani was exceptionally flavorful, tender and aromatic.", is_approved: true, is_featured: true },
        { id: 2, name: "Rajesh Verma", rating: 5, comment: "Wonderful ambiance, great food. The Tandoori Chicken was roasted to perfection.", is_approved: true, is_featured: false },
        { id: 3, name: "Suresh Pillai", rating: 4, comment: "Good service, clean, nicely designed.", is_approved: false, is_featured: false }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleModerate = async (reviewId, isApproved, isFeatured) => {
    const token = localStorage.getItem("filfora_token");
    try {
      const res = await fetch(`${API_URL}/reviews/${reviewId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ is_approved: isApproved, is_featured: isFeatured })
      });

      if (res.ok) {
        fetchReviews();
      }
    } catch (err) {
      console.error("Error moderating review:", err);
      setReviews(reviews.map(r => r.id === reviewId ? { ...r, is_approved: isApproved, is_featured: isFeatured } : r));
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!confirm("Are you sure you want to delete this customer review permanently?")) return;
    const token = localStorage.getItem("filfora_token");
    try {
      await fetch(`${API_URL}/reviews/${reviewId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchReviews();
    } catch (err) {
      console.error("Error deleting review:", err);
      setReviews(reviews.filter(r => r.id !== reviewId));
    }
  };

  return (
    <AdminLayout>
      <div id="admin-reviews-view" className="space-y-8">
        
        {/* Header */}
        <div className="pb-4 border-b border-brand-gold/10">
          <h1 className="text-3xl font-bold text-white font-playfair uppercase">Reviews Moderator</h1>
          <p className="text-xs text-gray-500 font-poppins mt-1">
            Moderate guest testimonials. Featured reviews appear on the customer home page carousel.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-brand-gold font-poppins py-20">Loading feedback list...</div>
                ) : !Array.isArray(reviews) || reviews.length === 0 ? (
          <div className="text-center py-20 text-gray-500 font-poppins text-sm">
            No customer reviews registered in the system.
          </div>
        ) : (
          <div className="space-y-4">
            {Array.isArray(reviews) && reviews.map((rev) => (
              <div key={rev.id} className="glass-card p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                
                {/* Info & Content */}
                <div className="space-y-2 font-poppins text-sm flex-grow">
                  <div className="flex items-center gap-3">
                    <span className="font-playfair text-lg font-bold text-white">{rev.name}</span>
                    <div className="flex gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={14} className="text-brand-gold fill-brand-gold" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed italic text-xs sm:text-sm">
                    " {rev.comment} "
                  </p>
                  
                  {/* Status Pills */}
                  <div className="flex gap-2 pt-1">
                    {rev.is_approved ? (
                      <span className="text-[9px] font-bold bg-green-950 text-green-500 px-2 py-0.5 rounded-full uppercase tracking-wider">Approved</span>
                    ) : (
                      <span className="text-[9px] font-bold bg-yellow-950 text-yellow-500 px-2 py-0.5 rounded-full uppercase tracking-wider">Pending Moderation</span>
                    )}
                    {rev.is_featured && (
                      <span className="text-[9px] font-bold bg-brand-gold/20 text-brand-gold px-2 py-0.5 rounded-full uppercase tracking-wider">Featured on Home</span>
                    )}
                  </div>
                </div>

                {/* Moderation Controls */}
                <div className="flex flex-wrap gap-2 w-full md:w-auto md:justify-end text-xs font-semibold uppercase tracking-wider font-poppins">
                  
                  {/* Approve/Disapprove Toggle */}
                  {rev.is_approved ? (
                    <button
                      onClick={() => handleModerate(rev.id, false, false)}
                      className="px-3.5 py-2 bg-yellow-900/40 hover:bg-yellow-900 border border-yellow-500/30 text-yellow-200 rounded-xl transition-colors"
                      title="Unapprove review"
                    >
                      Hide Review
                    </button>
                  ) : (
                    <button
                      onClick={() => handleModerate(rev.id, true, rev.is_featured)}
                      className="px-3.5 py-2 bg-green-950 hover:bg-green-800 border border-green-500/30 text-green-300 rounded-xl transition-colors flex items-center gap-1"
                    >
                      <Check size={14} /> Approve
                    </button>
                  )}

                  {/* Feature/Unfeature Toggle */}
                  {rev.is_approved && (
                    rev.is_featured ? (
                      <button
                        onClick={() => handleModerate(rev.id, true, false)}
                        className="px-3.5 py-2 bg-brand-lightGray border border-brand-gold/20 text-brand-gold rounded-xl hover:bg-brand-gray transition-colors"
                      >
                        Unfeature
                      </button>
                    ) : (
                      <button
                        onClick={() => handleModerate(rev.id, true, true)}
                        className="px-3.5 py-2 bg-brand-maroon hover:bg-brand-maroon/80 text-white rounded-xl transition-all duration-200 shadow flex items-center gap-1"
                      >
                        <Star size={12} fill="currentColor" /> Feature Carousel
                      </button>
                    )
                  )}

                  {/* Delete Review */}
                  <button
                    onClick={() => handleDeleteReview(rev.id)}
                    className="p-2 border border-red-500/30 hover:bg-red-950/20 text-red-400 rounded-xl transition-colors"
                    title="Delete Review"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
