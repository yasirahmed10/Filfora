import React, { useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, Utensils, CalendarDays, Star, Percent, LogOut, ArrowLeft } from "lucide-react";

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Route guard disabled by request: anyone can access admin layout without login
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("filfora_token");
    navigate("/");
  };

  const menuItems = [
    { name: "Overview", path: "/admin/dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "Menu Manager", path: "/admin/menu", icon: <Utensils size={18} /> },
    { name: "Reservations", path: "/admin/reservations", icon: <CalendarDays size={18} /> },
    { name: "Reviews", path: "/admin/reviews", icon: <Star size={18} /> },
    { name: "Offers & Promos", path: "/admin/offers", icon: <Percent size={18} /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-brand-black flex text-brand-cream font-poppins">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-brand-black border-r border-brand-gold/10 flex flex-col justify-between flex-shrink-0">
        <div className="p-6 space-y-8">
          
          {/* Logo / Header */}
          <div className="space-y-1">
            <span className="font-playfair text-2xl font-bold tracking-wider text-brand-gold block">
              Filfora
            </span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-poppins">
              Management Console
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                id={`admin-nav-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? "bg-brand-maroon text-white gold-glow"
                    : "text-gray-400 hover:bg-brand-lightGray hover:text-white"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-6 border-t border-brand-gold/10 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Site
          </Link>
          <button
            id="admin-logout-btn"
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-colors"
          >
            <LogOut size={18} />
            Logout Session
          </button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-grow p-8 overflow-y-auto max-h-screen">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>

    </div>
  );
}
