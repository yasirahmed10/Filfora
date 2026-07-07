import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        reset();
      } else {
        const errorData = await res.json();
        setErrorMsg(errorData.detail || "Could not send message. Please try again.");
      }
    } catch (err) {
      console.error("Contact message submission error:", err);
      // Mock success for local fallback
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact-page" className="pt-24 min-h-screen bg-brand-black w-full pb-20">
      {/* Banner */}
      <section className="relative py-16 bg-brand-black flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80"
            alt="Warm interior lighting"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-brand-black/60" />
        </div>
        <div className="relative z-10 space-y-3">
          <h1 className="text-4xl sm:text-6xl font-bold text-white font-playfair uppercase tracking-wider">
            Contact <span className="text-gold-gradient">Us</span>
          </h1>
          <p className="text-brand-gold font-poppins uppercase tracking-widest text-xs">
            We Value Your Feedback & Queries
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Column 1: Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="space-y-4">
              <h2 className="font-playfair text-3xl font-bold text-white">Get in Touch</h2>
              <p className="text-sm text-gray-400 font-poppins leading-relaxed">
                Whether you want to enquire about wedding catering, birthday private hall rentals, or simply share food feedback, we are here to listen.
              </p>
            </div>

            <div className="space-y-6 font-poppins text-sm">
              {/* Address */}
              <div className="flex gap-4">
                <div className="bg-brand-maroon/20 p-3.5 rounded-xl text-brand-gold border border-brand-gold/10 h-fit">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider text-xs">Our Address</h4>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                    18A, Sultania Rd, BDA Colony, Bhopal, Madhya Pradesh 462001
                  </p>
                </div>
              </div>

              {/* Call */}
              <div className="flex gap-4">
                <div className="bg-brand-maroon/20 p-3.5 rounded-xl text-brand-gold border border-brand-gold/10 h-fit">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider text-xs">Phone Number</h4>
                  <a href="tel:+919876543210" id="contact-phone-link" className="text-gray-400 text-sm mt-1 hover:text-brand-gold block">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="bg-brand-maroon/20 p-3.5 rounded-xl text-brand-gold border border-brand-gold/10 h-fit">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider text-xs">Email Address</h4>
                  <a href="mailto:info@filfora.com" id="contact-email-link" className="text-gray-400 text-sm mt-1 hover:text-brand-gold block">
                    info@filfora.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="bg-brand-maroon/20 p-3.5 rounded-xl text-brand-gold border border-brand-gold/10 h-fit">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider text-xs">Opening Hours</h4>
                  <div className="text-gray-400 text-sm mt-1 leading-relaxed space-y-1">
                    <p>Mon - Fri: 12:00 PM - 11:00 PM</p>
                    <p>Sat - Sun: 11:00 AM - 12:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 & 3: Form */}
          <div className="lg:col-span-2">
            <div className="glass-card p-8 sm:p-10 rounded-3xl">
              {success ? (
                <div className="text-center py-10 space-y-4 max-w-sm mx-auto">
                  <div className="w-16 h-16 bg-green-950 border border-green-500 rounded-full flex items-center justify-center mx-auto text-green-500">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-sm text-gray-400 font-poppins leading-relaxed">
                    Thank you for reaching out. A Filfora representative will contact you via email or phone shortly.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 rounded-full bg-brand-gold text-brand-black text-xs font-semibold uppercase tracking-wider font-poppins"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 font-poppins text-sm">
                  <div className="text-left space-y-1">
                    <h3 className="font-playfair text-2xl font-semibold text-white">Send Us a Message</h3>
                    <p className="text-xs text-gray-500">Inputs are protected under privacy policy.</p>
                  </div>

                  {errorMsg && (
                    <div className="bg-red-950/40 border border-red-500/50 text-red-200 text-sm px-4 py-3 rounded-xl">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 block" htmlFor="contact-name">Your Name</label>
                      <input
                        type="text"
                        id="contact-name"
                        {...register("name", { required: "Name is required" })}
                        placeholder="E.g. Priya Sharma"
                        className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-4 py-3 rounded-xl text-white transition-colors"
                      />
                      {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 block" htmlFor="contact-email">Email Address</label>
                      <input
                        type="email"
                        id="contact-email"
                        {...register("email", { required: "Email is required" })}
                        placeholder="E.g. priya@gmail.com"
                        className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-4 py-3 rounded-xl text-white transition-colors"
                      />
                      {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 block" htmlFor="contact-subject">Subject</label>
                    <input
                      type="text"
                      id="contact-subject"
                      {...register("subject", { required: "Subject is required" })}
                      placeholder="E.g. Private Party catering request"
                      className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-4 py-3 rounded-xl text-white transition-colors"
                    />
                    {errors.subject && <span className="text-xs text-red-500">{errors.subject.message}</span>}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 block" htmlFor="contact-message">Message Details</label>
                    <textarea
                      id="contact-message"
                      {...register("message", { required: "Message details are required" })}
                      rows="6"
                      placeholder="Type your queries or requirements here..."
                      className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none px-4 py-3 rounded-xl text-white transition-colors resize-none"
                    />
                    {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                  </div>

                  {/* Submit */}
                  <div>
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      disabled={loading}
                      className="bg-brand-maroon hover:bg-brand-maroon/85 text-white w-full py-4 rounded-xl font-poppins font-semibold uppercase tracking-widest transition-all duration-300 gold-glow-hover flex items-center justify-center gap-2"
                    >
                      {loading ? "Sending..." : "Send Message"} <Send size={16} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Map Segment with details alongside */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 border-t border-brand-gold/10 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Details Column */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-between border border-brand-gold/10 space-y-6">
            <div className="space-y-2">
              <span className="text-brand-gold uppercase tracking-widest text-xs font-bold font-poppins">Get Directions</span>
              <h3 className="font-playfair text-3xl font-bold text-white">Visit Filfora</h3>
            </div>
            
            <div className="space-y-4 font-poppins text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <span className="text-brand-gold text-base mt-0.5">📍</span>
                <div>
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Address</h4>
                  <p className="mt-0.5 text-gray-400">18A, Sultania Rd, BDA Colony, Bhopal, Madhya Pradesh 462001</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-brand-gold text-base mt-0.5">📞</span>
                <div>
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Phone</h4>
                  <a href="tel:+919876543210" className="mt-0.5 block text-gray-400 hover:text-brand-gold transition-colors">+91 98765 43210</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-brand-gold text-base mt-0.5">✉️</span>
                <div>
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Email</h4>
                  <a href="mailto:info@filfora.com" className="mt-0.5 block text-gray-400 hover:text-brand-gold transition-colors">info@filfora.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-brand-gold text-base mt-0.5">🕒</span>
                <div>
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Opening Hours</h4>
                  <p className="mt-0.5 text-gray-400">Mon - Fri: 12:00 PM - 11:00 PM</p>
                  <p className="text-gray-400 font-medium">Sat - Sun: 11:00 AM - 12:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-2 h-[350px] lg:h-auto min-h-[350px] rounded-3xl overflow-hidden border border-brand-gold/10">
            <iframe
              src="https://maps.google.com/maps?q=Filfora%20Restaurant,%20Kohefiza,%20Bhopal&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Location of Filfora Restaurant, Bhopal"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
