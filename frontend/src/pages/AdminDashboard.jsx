import React, { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { Users, CalendarCheck, MessageSquare, Star, Sparkles, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const [reservations, setReservations] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [messages, setMessages] = useState([]);
  const [menuCount, setMenuCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  useEffect(() => {
    const fetchAnalytics = async () => {
      const token = localStorage.getItem("filfora_token");
      const headers = { Authorization: `Bearer ${token}` };

      try {
        const [resR, resRev, resMsg, resMenu] = await Promise.all([
          fetch(`${API_URL}/reservations`, { headers }),
          fetch(`${API_URL}/reviews/admin`, { headers }),
          fetch(`${API_URL}/contact`, { headers }),
          fetch(`${API_URL}/menu/items`)
        ]);

        const reservationsData = await resR.json();
        const reviewsData = await resRev.json();
        const messagesData = await resMsg.json();
        const menuData = await resMenu.json();

        setReservations(Array.isArray(reservationsData) ? reservationsData : []);
        setReviews(Array.isArray(reviewsData) ? reviewsData : []);
        setMessages(Array.isArray(messagesData) ? messagesData : []);
        setMenuCount(Array.isArray(menuData) ? menuData.length : 0);
      } catch (err) {
        console.error("Dashboard analytics fetch error:", err);
        // Offline mocks
        setReservations([
          { id: 1, name: "Suresh Pillai", guests: 4, date: "2026-07-08", time: "19:00", status: "pending" },
          { id: 2, name: "Ramesh Kumar", guests: 2, date: "2026-07-08", time: "20:00", status: "accepted" }
        ]);
        setReviews([
          { id: 1, name: "Ananya", rating: 5, comment: "Amazing", is_approved: true }
        ]);
        setMessages([
          { id: 1, name: "Harish", email: "harish@mail.com", subject: "Catering", message: "Need a quote" }
        ]);
        setMenuCount(8);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const todayStr = new Date().toISOString().split("T")[0];
  const todayReservations = reservations.filter((r) => r.date === todayStr);
  const pendingReservations = reservations.filter((r) => r.status === "pending");

  return (
    <AdminLayout>
      <div id="admin-dashboard-view" className="space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-brand-gold/10">
          <div>
            <h1 className="text-3xl font-bold text-white font-playfair uppercase">Console Dashboard</h1>
            <p className="text-xs text-gray-500 font-poppins mt-1">
              Overview of Filfora Restaurant analytics and operations.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 rounded-full border border-brand-gold/20 text-xs font-semibold">
            <Sparkles size={14} /> Analytics Live
          </div>
        </div>

        {loading ? (
          <div className="text-center text-brand-gold font-poppins py-20">Computing metrics...</div>
        ) : (
          <>
            {/* Analytics Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Stat 1 */}
              <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
                <div className="bg-brand-maroon/20 p-4 rounded-xl text-brand-gold border border-brand-gold/10">
                  <CalendarCheck size={24} />
                </div>
                <div>
                  <span className="text-xs text-gray-500 block">Total Reservations</span>
                  <span className="text-2xl font-bold text-white">{reservations.length}</span>
                </div>
              </div>
              {/* Stat 2 */}
              <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
                <div className="bg-yellow-950/20 p-4 rounded-xl text-yellow-500 border border-yellow-500/10">
                  <Users size={24} />
                </div>
                <div>
                  <span className="text-xs text-gray-500 block">Pending Slots</span>
                  <span className="text-2xl font-bold text-yellow-500">{pendingReservations.length}</span>
                </div>
              </div>
              {/* Stat 3 */}
              <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
                <div className="bg-green-950/20 p-4 rounded-xl text-green-500 border border-green-500/10">
                  <Star size={24} />
                </div>
                <div>
                  <span className="text-xs text-gray-500 block">Total Reviews</span>
                  <span className="text-2xl font-bold text-green-500">{reviews.length}</span>
                </div>
              </div>
              {/* Stat 4 */}
              <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
                <div className="bg-blue-950/20 p-4 rounded-xl text-blue-500 border border-blue-500/10">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <span className="text-xs text-gray-500 block">Customer Queries</span>
                  <span className="text-2xl font-bold text-blue-500">{messages.length}</span>
                </div>
              </div>
            </div>

            {/* Bottom Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Recent Reservations */}
              <div className="glass-card p-6 rounded-3xl space-y-4">
                <h3 className="font-playfair text-xl font-bold text-white uppercase tracking-wider">
                  Upcoming Bookings
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm font-poppins">
                    <thead>
                      <tr className="border-b border-brand-gold/10 text-gray-500 text-xs uppercase tracking-wider">
                        <th className="pb-3 font-semibold">Guest</th>
                        <th className="pb-3 font-semibold">Count</th>
                        <th className="pb-3 font-semibold">Date & Time</th>
                        <th className="pb-3 font-semibold text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-gold/5">
                      {reservations.slice(0, 5).map((res) => (
                        <tr key={res.id}>
                          <td className="py-3 font-medium text-white">{res.name}</td>
                          <td className="py-3 text-gray-400">{res.guests} Pax</td>
                          <td className="py-3 text-gray-400">{res.date} @ {res.time}</td>
                          <td className="py-3 text-right">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                              res.status === "accepted" ? "bg-green-950 text-green-500" :
                              res.status === "rejected" ? "bg-red-950 text-red-500" :
                              "bg-yellow-950 text-yellow-500"
                            }`}>
                              {res.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {reservations.length === 0 && (
                        <tr>
                          <td colSpan="4" className="text-center py-6 text-gray-500">No reservations recorded yet.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Popular Products / Categories Summary */}
              <div className="glass-card p-6 rounded-3xl space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="font-playfair text-xl font-bold text-white uppercase tracking-wider mb-4">
                    Product Summary
                  </h3>
                  <div className="space-y-4 font-poppins">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Total Items in Menu:</span>
                      <span className="font-bold text-brand-gold">{menuCount} Dishes</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Approved Reviews Rate:</span>
                      <span className="font-bold text-brand-gold">
                        {reviews.length > 0
                          ? `${Math.round((reviews.filter(r => r.is_approved).length / reviews.length) * 100)}%`
                          : "0%"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Active Offers Available:</span>
                      <span className="font-bold text-brand-gold">2 Coupons</span>
                    </div>
                  </div>
                </div>
                
                {/* Premium Accent Info Card */}
                <div className="bg-brand-maroon/10 border border-brand-gold/15 p-4 rounded-xl flex items-start gap-3 mt-6">
                  <TrendingUp className="text-brand-gold mt-1 flex-shrink-0" size={18} />
                  <div>
                    <h5 className="font-bold text-xs text-white uppercase tracking-wider">Quick Promotion Tip</h5>
                    <p className="text-[10px] text-gray-400 leading-relaxed mt-1">
                      Keep your offers updated! Offer a Birthday discount code to increase reservation conversions during mid-week slots.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </>
        )}

      </div>
    </AdminLayout>
  );
}
