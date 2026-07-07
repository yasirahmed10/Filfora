import React, { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { Check, X, Calendar, Clock, Phone, Mail, Award, CheckCircle, Trash } from "lucide-react";

export default function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  const fetchReservations = async () => {
    const token = localStorage.getItem("filfora_token");
    try {
      const res = await fetch(`${API_URL}/reservations`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setReservations(data);
    } catch (err) {
      console.error("Error fetching admin reservations:", err);
      // Offline fallback
      setReservations([
        { id: 1, name: "Suresh Pillai", phone: "9876543210", email: "suresh@mail.com", guests: 4, date: "2026-07-08", time: "19:00", status: "pending", special_requests: "Window seat if possible" },
        { id: 2, name: "Ramesh Kumar", phone: "9876543211", email: "ramesh@mail.com", guests: 2, date: "2026-07-09", time: "20:00", status: "accepted", special_requests: "" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleUpdateStatus = async (resId, newStatus) => {
    const token = localStorage.getItem("filfora_token");
    try {
      const res = await fetch(`${API_URL}/reservations/${resId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        fetchReservations();
      }
    } catch (err) {
      console.error("Error updating reservation status:", err);
      setReservations(reservations.map(r => r.id === resId ? { ...r, status: newStatus } : r));
    }
  };

  const filteredReservations = Array.isArray(reservations)
    ? (statusFilter === "all"
        ? reservations
        : reservations.filter(r => r.status === statusFilter))
    : [];

  return (
    <AdminLayout>
      <div id="admin-reservations-view" className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-4 border-b border-brand-gold/10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white font-playfair uppercase">Reservations</h1>
            <p className="text-xs text-gray-500 font-poppins mt-1">
              Manage client dining slots and approval notifications.
            </p>
          </div>

          {/* Quick Filters */}
          <div className="flex gap-2">
            {["all", "pending", "accepted", "completed", "rejected"].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider font-poppins transition-colors ${
                  statusFilter === status
                    ? "bg-brand-gold text-brand-black"
                    : "bg-brand-gray text-brand-cream hover:bg-brand-lightGray"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center text-brand-gold font-poppins py-20">Loading reservations list...</div>
        ) : filteredReservations.length === 0 ? (
          <div className="text-center py-20 text-gray-500 font-poppins text-sm">
            No reservations found in this status category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReservations.map((res) => (
              <div
                key={res.id}
                className={`glass-card p-6 rounded-2xl border-l-4 space-y-4 flex flex-col justify-between ${
                  res.status === "accepted" ? "border-l-green-500" :
                  res.status === "rejected" ? "border-l-red-500" :
                  res.status === "completed" ? "border-l-blue-500" :
                  "border-l-yellow-500"
                }`}
              >
                {/* Upper Section */}
                <div className="space-y-3 font-poppins text-xs text-gray-400">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-playfair text-lg font-bold text-white leading-tight">{res.name}</h4>
                      <span className="text-[10px] text-brand-gold font-semibold uppercase tracking-wider block mt-1">
                        Party of {res.guests} Pax
                      </span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      res.status === "accepted" ? "bg-green-950 text-green-500" :
                      res.status === "rejected" ? "bg-red-950 text-red-500" :
                      res.status === "completed" ? "bg-blue-950 text-blue-500" :
                      "bg-yellow-950 text-yellow-500"
                    }`}>
                      {res.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 text-white">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-brand-gold" />
                      <span>{res.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-brand-gold" />
                      <span>{res.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone size={14} className="text-brand-gold" />
                      <span>{res.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <Mail size={14} className="text-brand-gold animate-pulse" />
                      <span className="truncate">{res.email}</span>
                    </div>
                  </div>

                  {res.special_requests && (
                    <div className="bg-brand-black/40 p-3 rounded-lg border border-brand-gold/10 text-gray-300 italic">
                      " {res.special_requests} "
                    </div>
                  )}
                </div>

                {/* Actions */}
                {res.status === "pending" && (
                  <div className="flex gap-3 pt-4 border-t border-brand-gold/10 font-poppins text-xs font-semibold uppercase tracking-wider">
                    <button
                      onClick={() => handleUpdateStatus(res.id, "accepted")}
                      className="flex-grow flex items-center justify-center gap-1 bg-green-700 hover:bg-green-600 text-white py-2.5 rounded-xl transition-colors"
                    >
                      <Check size={14} /> Accept
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(res.id, "rejected")}
                      className="flex-grow flex items-center justify-center gap-1 bg-red-800 hover:bg-red-700 text-white py-2.5 rounded-xl transition-colors"
                    >
                      <X size={14} /> Reject
                    </button>
                  </div>
                )}

                {res.status === "accepted" && (
                  <div className="flex gap-3 pt-4 border-t border-brand-gold/10 font-poppins text-xs font-semibold uppercase tracking-wider">
                    <button
                      onClick={() => handleUpdateStatus(res.id, "completed")}
                      className="w-full flex items-center justify-center gap-1 bg-blue-700 hover:bg-blue-600 text-white py-2.5 rounded-xl transition-colors"
                    >
                      <CheckCircle size={14} /> Complete Visit
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
