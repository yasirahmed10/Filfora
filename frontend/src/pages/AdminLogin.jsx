import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { ShieldAlert, Key, Mail, ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMsg("");

    // OAuth2PasswordRequestForm expects Form Data urlencoded
    const formData = new URLSearchParams();
    formData.append("username", data.email);
    formData.append("password", data.password);

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      if (res.ok) {
        const result = await res.json();
        localStorage.setItem("filfora_token", result.access_token);
        navigate("/admin/dashboard");
      } else {
        const errData = await res.json();
        setErrorMsg(errData.detail || "Invalid email or password.");
      }
    } catch (err) {
      console.error("Login connection error:", err);
      // fallback simulation for offline testing
      if (data.email === "admin@filfora.com" && data.password === "filfora123") {
        localStorage.setItem("filfora_token", "mock-token-12345");
        navigate("/admin/dashboard");
      } else {
        setErrorMsg("Connection failed. Try (admin@filfora.com / filfora123) for mock offline login.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="admin-login-page" className="min-h-screen bg-brand-black flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full glass-card p-8 rounded-3xl space-y-8 gold-border">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-brand-maroon/20 text-brand-gold border border-brand-gold/15 rounded-full flex items-center justify-center mx-auto mb-2">
            <ShieldAlert size={24} />
          </div>
          <h1 className="font-playfair text-3xl font-bold text-white uppercase tracking-wider">
            Admin <span className="text-gold-gradient">Login</span>
          </h1>
          <p className="text-xs text-gray-500 font-poppins">
            Access secure Filfora Restaurant Dashboard
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-950/40 border border-red-500/50 text-red-200 text-xs px-4 py-3 rounded-xl font-poppins">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 font-poppins text-sm">
          {/* Email */}
          <div className="space-y-1">
            <label className="text-xs text-gray-400 block" htmlFor="login-email">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 pointer-events-none">
                <Mail size={16} />
              </span>
              <input
                type="email"
                id="login-email"
                {...register("email", { required: "Email is required" })}
                placeholder="admin@filfora.com"
                className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none pl-10 pr-4 py-3 rounded-xl text-white transition-colors"
              />
            </div>
            {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-xs text-gray-400 block" htmlFor="login-password">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 pointer-events-none">
                <Key size={16} />
              </span>
              <input
                type="password"
                id="login-password"
                {...register("password", { required: "Password is required" })}
                placeholder="••••••••"
                className="w-full bg-brand-black border border-brand-gold/15 focus:border-brand-gold/55 focus:outline-none pl-10 pr-4 py-3 rounded-xl text-white transition-colors"
              />
            </div>
            {errors.password && <span className="text-xs text-red-500">{errors.password.message}</span>}
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              id="login-submit-btn"
              disabled={loading}
              className="w-full bg-brand-maroon hover:bg-brand-maroon/85 text-white py-3.5 rounded-xl font-semibold uppercase tracking-wider transition-all duration-300 gold-glow-hover flex items-center justify-center gap-2"
            >
              {loading ? "Authenticating..." : "Login to Console"} <ArrowRight size={16} />
            </button>
          </div>
        </form>

        {/* Helper Tip */}
        <div className="text-center pt-2">
          <span className="text-[10px] text-gray-600 block">
            Default credentials for seeding: <br />
            Email: <code className="text-brand-gold">admin@filfora.com</code> / Pass: <code className="text-brand-gold">filfora123</code>
          </span>
        </div>

      </div>
    </div>
  );
}
