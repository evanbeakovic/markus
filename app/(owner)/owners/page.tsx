"use client";

import Navbar from "@/components/Navbar";
import { useTheme } from "@/components/ThemeProvider";
import { useState } from "react";

const stats = [
  { value: "94%", label: "Average Occupancy", sub: "across managed properties" },
  { value: "40+", label: "Years Experience", sub: "in Tenerife property management" },
  { value: "200+", label: "Properties Managed", sub: "across the island" },
  { value: "24/7", label: "Owner Support", sub: "dedicated account managers" },
];

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="2" />
        <circle cx="12" cy="11" r="3" />
        <path d="M6 20a6 6 0 0112 0" />
      </svg>
    ),
    title: "Professional Photography",
    desc: "Our in-house team creates stunning visuals — photography, floor plans, and virtual tours that convert browsers into bookers.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    title: "Full Listing Management",
    desc: "We handle every detail — listings across all major platforms, dynamic pricing, calendar management, and review strategy.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: "Guest Experience",
    desc: "Concierge-level hosting from check-in to check-out. Our team ensures 5-star experiences that drive repeat bookings.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: "Owner Dashboard",
    desc: "Real-time visibility into bookings, revenue, and maintenance — available on any device, updated live.",
  },
];

export default function OwnersPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "Villa",
    location: "",
    message: "",
  });

  // Hero palette — switches with theme
  const heroBg = isDark ? "#1a1a1a" : "#f0ece2";
  const heroGridColor = isDark ? "#c9a84c" : "rgba(0,0,0,0.06)";
  const gradientFrom = isDark ? "#1a1a1a" : "#f0ece2";
  const gradientMid = isDark ? "rgba(26,26,26,0.8)" : "rgba(240,236,226,0.8)";
  const heroH1Color = isDark ? "#ffffff" : "#1a1a1a";
  const heroBodyColor = isDark ? "rgba(255,255,255,0.6)" : "rgba(26,26,26,0.65)";
  const statCardBg = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)";
  const statCardBorder = isDark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.12)";
  const statLabelColor = isDark ? "#ffffff" : "#1a1a1a";
  const statSubColor = isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.45)";
  const secondaryBtnBorder = isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)";
  const secondaryBtnColor = isDark ? "rgba(255,255,255,0.7)" : "rgba(26,26,26,0.7)";
  const secondaryBtnHoverBorder = isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-[#0d0d0d] text-white" : "bg-[#f8f6f1] text-[#0d0d0d]"
      }`}
    >
      <Navbar />

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section
        className="relative pt-16 min-h-screen flex items-center overflow-hidden transition-colors duration-300"
        style={{ backgroundColor: heroBg }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            opacity: isDark ? 0.04 : 1,
            backgroundImage: `
              linear-gradient(${heroGridColor} 1px, transparent 1px),
              linear-gradient(90deg, ${heroGridColor} 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Directional gradient — fades from hero bg toward center */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right, ${gradientFrom}, ${gradientMid}, transparent)`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid md:grid-cols-2 gap-10 sm:gap-16 items-center w-full">
          {/* Left: Copy */}
          <div>
            <p
              className="font-dm text-xs tracking-[0.3em] uppercase mb-4 sm:mb-6"
              style={{ color: "#c9a84c" }}
            >
              For Property Owners
            </p>

            {/* ── Headline: single line on desktop via calibrated clamp ── */}
            <h1
              className="font-cormorant mb-4 sm:mb-6 leading-none whitespace-nowrap"
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                color: heroH1Color,
              }}
            >
              Let your property work for you.
            </h1>

            <p
              className="font-dm text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 max-w-lg"
              style={{ color: heroBodyColor }}
            >
              With over 40 years of expertise managing properties across Tenerife, Marcus handles
              every detail — so you receive the returns without the demands.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#valuation"
                className="inline-flex items-center justify-center font-dm text-sm font-medium px-6 sm:px-8 py-3.5 min-h-[48px] rounded text-[#0d0d0d] transition-all hover:opacity-90 active:scale-95"
                style={{ backgroundColor: "#c9a84c" }}
              >
                Get a free valuation
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center font-dm text-sm px-6 sm:px-8 py-3.5 min-h-[48px] rounded border transition-all"
                style={{
                  borderColor: secondaryBtnBorder,
                  color: secondaryBtnColor,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = secondaryBtnHoverBorder;
                  (e.currentTarget as HTMLAnchorElement).style.color = isDark ? "#fff" : "#1a1a1a";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = secondaryBtnBorder;
                  (e.currentTarget as HTMLAnchorElement).style.color = secondaryBtnColor;
                }}
              >
                How it works
              </a>
            </div>
          </div>

          {/* Right: Stats 2×2 grid — always 2 columns, scales padding */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="rounded-[6px] p-4 sm:p-6 backdrop-blur-sm"
                style={{ backgroundColor: statCardBg, border: `1px solid ${statCardBorder}` }}
              >
                <p
                  className="font-cormorant text-3xl sm:text-4xl font-semibold mb-1"
                  style={{ color: "#c9a84c" }}
                >
                  {stat.value}
                </p>
                <p
                  className="font-dm text-xs sm:text-sm font-medium mb-1"
                  style={{ color: statLabelColor }}
                >
                  {stat.label}
                </p>
                <p
                  className="font-dm text-[11px] sm:text-xs leading-snug"
                  style={{ color: statSubColor }}
                >
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ──────────────────────────────────────────── */}
      <section
        id="how-it-works"
        className={`py-14 sm:py-20 lg:py-24 px-4 sm:px-6 transition-colors ${
          isDark ? "bg-[#0d0d0d]" : "bg-[#f8f6f1]"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p
              className="font-dm text-xs tracking-[0.3em] uppercase mb-3 sm:mb-4"
              style={{ color: "#c9a84c" }}
            >
              What we do
            </p>
            <h2
              className={`font-cormorant text-3xl sm:text-4xl md:text-5xl font-light ${
                isDark ? "text-white" : "text-[#0d0d0d]"
              }`}
            >
              Everything. Handled.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className={`p-5 sm:p-6 lg:p-8 rounded-[6px] border transition-all hover:-translate-y-1 ${
                  isDark
                    ? "bg-[#161616] border-white/8 hover:border-[#c9a84c]/30"
                    : "bg-white border-black/8 hover:border-[#c9a84c]/40 shadow-sm"
                }`}
              >
                <div className="mb-4 sm:mb-5" style={{ color: "#c9a84c" }}>
                  {f.icon}
                </div>
                <h3
                  className={`font-cormorant text-xl font-medium mb-2 sm:mb-3 ${
                    isDark ? "text-white" : "text-[#0d0d0d]"
                  }`}
                >
                  {f.title}
                </h3>
                <p
                  className={`font-dm text-sm leading-relaxed ${
                    isDark ? "text-white/50" : "text-black/55"
                  }`}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Valuation form ────────────────────────────────────── */}
      <section
        id="valuation"
        className={`py-14 sm:py-20 lg:py-24 px-4 sm:px-6 border-t transition-colors ${
          isDark ? "bg-[#0d0d0d] border-white/5" : "bg-white border-black/5"
        }`}
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 sm:gap-16 items-start">
          <div>
            <p
              className="font-dm text-xs tracking-[0.3em] uppercase mb-3 sm:mb-4"
              style={{ color: "#c9a84c" }}
            >
              Free Valuation
            </p>
            <h2
              className={`font-cormorant text-3xl sm:text-4xl md:text-5xl font-light mb-4 sm:mb-6 ${
                isDark ? "text-white" : "text-[#0d0d0d]"
              }`}
            >
              List your property in 48 hours.
            </h2>
            <p
              className={`font-dm text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 ${
                isDark ? "text-white/55" : "text-black/55"
              }`}
            >
              Share a few details and your dedicated Marcus account manager will be in touch with a
              tailored rental projection and management proposal — at no cost, no commitment.
            </p>
            <ul className="space-y-3">
              {[
                "Revenue forecast based on local market data",
                "Recommended management tier for your property",
                "Occupancy projections by season",
                "Onboarding timeline and first steps",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "#c9a84c" }}
                  >
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="3.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span
                    className={`font-dm text-sm ${isDark ? "text-white/60" : "text-black/60"}`}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`rounded-[6px] border p-5 sm:p-8 ${
              isDark ? "bg-[#161616] border-white/8" : "bg-[#f8f6f1] border-black/8"
            }`}
          >
            <h3
              className={`font-cormorant text-2xl font-medium mb-5 sm:mb-6 ${
                isDark ? "text-white" : "text-[#0d0d0d]"
              }`}
            >
              Request a free valuation
            </h3>
            <div className="space-y-4">
              {[
                { label: "Full name", key: "name", type: "text", placeholder: "John Smith" },
                { label: "Email address", key: "email", type: "email", placeholder: "john@email.com" },
                { label: "Phone number", key: "phone", type: "tel", placeholder: "+34 600 000 000" },
                { label: "Property location", key: "location", type: "text", placeholder: "e.g. Costa Adeje" },
              ].map((field) => (
                <div key={field.key}>
                  <label
                    className={`font-dm text-xs tracking-wide uppercase mb-1.5 block ${
                      isDark ? "text-white/40" : "text-black/40"
                    }`}
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) => setFormData((p) => ({ ...p, [field.key]: e.target.value }))}
                    className={`w-full font-dm text-sm px-4 py-3 min-h-[48px] rounded border outline-none transition-colors focus:border-[#c9a84c] ${
                      isDark
                        ? "bg-[#0d0d0d] border-white/10 text-white placeholder-white/25"
                        : "bg-white border-black/10 text-[#0d0d0d] placeholder-black/25"
                    }`}
                  />
                </div>
              ))}

              <div>
                <label
                  className={`font-dm text-xs tracking-wide uppercase mb-1.5 block ${
                    isDark ? "text-white/40" : "text-black/40"
                  }`}
                >
                  Property type
                </label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => setFormData((p) => ({ ...p, propertyType: e.target.value }))}
                  className={`w-full font-dm text-sm px-4 py-3 min-h-[48px] rounded border outline-none transition-colors focus:border-[#c9a84c] ${
                    isDark
                      ? "bg-[#0d0d0d] border-white/10 text-white"
                      : "bg-white border-black/10 text-[#0d0d0d]"
                  }`}
                >
                  {["Villa", "Apartment", "Penthouse", "Finca", "Studio", "Other"].map((t) => (
                    <option key={t} value={t} className={isDark ? "bg-[#161616]" : "bg-white"}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className={`font-dm text-xs tracking-wide uppercase mb-1.5 block ${
                    isDark ? "text-white/40" : "text-black/40"
                  }`}
                >
                  Message (optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Any additional details about your property…"
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  className={`w-full font-dm text-sm px-4 py-3 rounded border outline-none resize-none transition-colors focus:border-[#c9a84c] ${
                    isDark
                      ? "bg-[#0d0d0d] border-white/10 text-white placeholder-white/25"
                      : "bg-white border-black/10 text-[#0d0d0d] placeholder-black/25"
                  }`}
                />
              </div>

              <button
                className="w-full font-dm text-sm font-medium py-4 min-h-[52px] rounded text-[#0d0d0d] transition-all hover:opacity-90 active:scale-95 mt-2"
                style={{ backgroundColor: "#c9a84c" }}
              >
                Request valuation — it&apos;s free
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA strip ──────────────────────────────────── */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 text-center transition-colors duration-300"
        style={{ backgroundColor: heroBg }}
      >
        <h2
          className="font-cormorant text-2xl sm:text-3xl md:text-4xl font-light mb-5 sm:mb-6"
          style={{ color: heroH1Color }}
        >
          Ready to maximise your property&apos;s potential?
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <a
            href="#valuation"
            className="inline-flex items-center justify-center font-dm text-sm font-medium px-8 py-3.5 min-h-[48px] rounded text-[#0d0d0d] hover:opacity-90 transition-all"
            style={{ backgroundColor: "#c9a84c" }}
          >
            Get a free valuation
          </a>
          <a
            href="tel:+34900000000"
            className="inline-flex items-center justify-center font-dm text-sm px-8 py-3.5 min-h-[48px] rounded border transition-all"
            style={{ borderColor: secondaryBtnBorder, color: secondaryBtnColor }}
          >
            Call us: +34 900 000 000
          </a>
        </div>
      </section>
    </div>
  );
}
