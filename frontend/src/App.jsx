import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

// Customer Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Gallery from "./pages/Gallery";
import Reservations from "./pages/Reservations";
import Contact from "./pages/Contact";

// Admin Pages
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminMenu from "./pages/AdminMenu";
import AdminReservations from "./pages/AdminReservations";
import AdminReviews from "./pages/AdminReviews";
import AdminOffers from "./pages/AdminOffers";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-brand-black text-brand-cream selection:bg-brand-gold selection:text-brand-black">
        {/* Customer Navbar (hidden inside Admin layout screens automatically) */}
        <Navbar />

        {/* Content routing */}
        <div className="flex-grow">
          <Routes>
            {/* Customer Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/contact" element={<Contact />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/login" element={<AdminDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/menu" element={<AdminMenu />} />
            <Route path="/admin/reservations" element={<AdminReservations />} />
            <Route path="/admin/reviews" element={<AdminReviews />} />
            <Route path="/admin/offers" element={<AdminOffers />} />
          </Routes>
        </div>

        {/* Customer Floating Buttons (hidden inside Admin layout automatically) */}
        <FloatingButtons />

        {/* Customer Footer (hidden inside Admin layout automatically) */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
