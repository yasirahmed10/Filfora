import React from "react";
import { MessageSquare, PhoneCall } from "lucide-react";

export default function FloatingButtons() {
  // Hide on admin layout
  const isAdminPage = window.location.pathname.startsWith("/admin");
  if (isAdminPage) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hello%20Filfora!%20I'd%20like%20to%20know%20more%20about%20table%20bookings%20and%20offers."
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp"
        className="flex items-center justify-center bg-[#25D366] hover:bg-[#20ba56] text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
        title="Chat on WhatsApp"
      >
        <MessageSquare size={24} fill="#fff" />
      </a>

      {/* Call Button */}
      <a
        href="tel:+919876543210"
        id="floating-call"
        className="flex items-center justify-center bg-brand-maroon hover:bg-brand-maroon/85 text-white p-3.5 rounded-full shadow-2xl border border-brand-gold/30 transition-all duration-300 hover:scale-110 hover:rotate-12"
        title="Call Filfora"
      >
        <PhoneCall size={24} />
      </a>
    </div>
  );
}
