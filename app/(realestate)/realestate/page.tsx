"use client";

import Navbar from "@/components/Navbar";
import { useTheme } from "@/components/ThemeProvider";
import { realEstateListings } from "@/lib/mock-data";
import { useState } from "react";

type Tab = "buy" | "sell" | "rent";

export default function RealEstatePage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeTab, setActiveTab] = useState<Tab>("buy");
  const [sellForm, setSellForm] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "Apartment",
    price: "",
    message: "",
  });

  const listings = realEstateListings.filter((l) =>
    activeTab === "buy" ? l.type === "buy" : l.type === "rent"
  );

  const textPrimary = isDark ? "text-white" : "text-[#0d0d0d]";
  const textMuted = isDark ? "text-white/50" : "text-black/50";
  const cardBg = isDark ? "bg-[#161616] border-white/8" : "bg-white border-black/8 shadow-sm";

  // Hero palette — switches with theme
  const heroBg = isDark ? "#0d0d0d" : "#f0ece2";
  const heroGridColor = isDark ? "#c9a84c" : "rgba(0,0,0,0.06)";
  const heroCircleColor = isDark ? "#c9a84c" : "rgba(0,0,0,0.2)";
  const heroGradientTo = isDark ? "#0d0d0d" : "#f0ece2";
  const heroH1Color = isDark ? "#ffffff" : "#1a1a1a";
  const heroBodyColor = isDark ? "rgba(255,255,255,0.55)" : "rgba(26,26,26,0.65)";
  const heroStatLabelColor = isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.45)";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-[#0d0d0d] text-white" : "bg-[#f8f6f1] text-[#0d0d0d]"
      }`}
    >
      <Navbar />

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section
        className="relative pt-16 min-h-[55vh] flex items-center overflow-hidden transition-colors duration-300"
        style={{ backgroundColor: heroBg }}
      >
        {/* Grid overlay — gold in dark, faint black in light */}
        <div
          className="absolute inset-0"
          style={{
            opacity: isDark ? 0.06 : 1,
            backgroundImage: `
              linear-gradient(${heroGridColor} 1px, transparent 1px),
              linear-gradient(90deg, ${heroGridColor} 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        {/* Decorative circles — right-anchored, clipped by overflow-hidden */}
        <div
          className="absolute -right-40 top-1/2 -translate-y-1/2 w-[min(700px,180vw)] h-[min(700px,180vw)] rounded-full pointer-events-none"
          style={{
            border: `1px solid ${heroCircleColor}`,
            opacity: isDark ? 0.04 : 0.35,
          }}
        />
        <div
          className="absolute -right-20 top-1/2 -translate-y-1/2 w-[min(400px,100vw)] h-[min(400px,100vw)] rounded-full pointer-events-none"
          style={{
            border: `1px solid ${heroCircleColor}`,
            opacity: isDark ? 0.06 : 0.5,
          }}
        />

        {/* Bottom fade to page background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to bottom, transparent 40%, ${heroGradientTo})`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 w-full">
          <p
            className="font-dm text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-5"
            style={{ color: "#c9a84c" }}
          >
            Marcus Real Estate · Tenerife
          </p>

          {/* ── Headline: single line on desktop via calibrated clamp ── */}
          <h1
            className="font-cormorant mb-4 sm:mb-6 leading-none whitespace-nowrap"
            style={{
              fontSize: "clamp(1.75rem, 5.5vw, 4.5rem)",
              color: heroH1Color,
            }}
          >
            Find your place in Tenerife.
          </h1>

          <p
            className="font-dm text-base sm:text-lg max-w-2xl leading-relaxed"
            style={{ color: heroBodyColor }}
          >
            Whether you&apos;re looking to buy, sell, or find a long-term home — Marcus brings
            forty years of island expertise to every transaction.
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-6 sm:gap-10 mt-8 sm:mt-12">
            {[
              { value: "40+", label: "Years in Tenerife" },
              { value: "850+", label: "Properties sold" },
              { value: "€2.1B", label: "Total transactions" },
            ].map((s) => (
              <div key={s.label}>
                <p
                  className="font-cormorant text-2xl sm:text-3xl font-semibold"
                  style={{ color: "#c9a84c" }}
                >
                  {s.value}
                </p>
                <p
                  className="font-dm text-[11px] sm:text-xs mt-0.5"
                  style={{ color: heroStatLabelColor }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tabs + Listings ───────────────────────────────────── */}
      <section
        className={`py-12 sm:py-16 lg:py-20 px-4 sm:px-6 transition-colors ${
          isDark ? "bg-[#0d0d0d]" : "bg-[#f8f6f1]"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          {/* Tabs — scrollable on very narrow screens */}
          <div className="flex items-center gap-0 mb-8 sm:mb-12 overflow-x-auto">
            {(["buy", "sell", "rent"] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-dm text-sm px-4 sm:px-6 py-3 min-h-[48px] border-b-2 transition-all shrink-0 ${
                  activeTab === tab
                    ? "border-[#c9a84c] text-[#c9a84c]"
                    : isDark
                    ? "border-white/10 text-white/40 hover:text-white"
                    : "border-black/10 text-black/40 hover:text-black"
                }`}
              >
                {tab === "rent"
                  ? "Long-term Rent"
                  : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
            <div
              className={`flex-1 border-b-2 min-w-[20px] ${
                isDark ? "border-white/10" : "border-black/10"
              }`}
            />
          </div>

          {/* Sell tab content */}
          {activeTab === "sell" ? (
            <div className="flex flex-col items-center text-center py-8 sm:py-12">
              <p
                className="font-dm text-xs tracking-[0.3em] uppercase mb-3 sm:mb-4"
                style={{ color: "#c9a84c" }}
              >
                Sell with Marcus
              </p>
              <h2
                className={`font-cormorant text-3xl sm:text-4xl md:text-5xl font-light mb-4 sm:mb-6 ${textPrimary}`}
              >
                Ready to sell your property?
              </h2>
              <p className={`font-dm text-sm sm:text-base max-w-lg mx-auto mb-6 sm:mb-8 ${textMuted}`}>
                Our market-leading approach combines expert valuation, premium marketing, and a
                network of pre-qualified buyers — to achieve the best outcome for you.
              </p>
              <button
                onClick={() => {
                  document.getElementById("sell-form")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex font-dm text-sm font-medium px-8 py-3.5 min-h-[48px] rounded text-[#0d0d0d] transition-all hover:opacity-90 items-center justify-center"
                style={{ backgroundColor: "#c9a84c" }}
              >
                Get a free valuation
              </button>

              {/* Process steps — 1 col mobile, 2 tablet, 4 desktop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10 sm:mt-16 w-full text-left">
                {[
                  {
                    step: "01",
                    title: "Free Valuation",
                    desc: "We assess your property and provide a market-accurate price.",
                  },
                  {
                    step: "02",
                    title: "Premium Marketing",
                    desc: "Professional photography, staging advice, and multi-platform exposure.",
                  },
                  {
                    step: "03",
                    title: "Qualified Viewings",
                    desc: "We pre-qualify all buyers before bringing them to your property.",
                  },
                  {
                    step: "04",
                    title: "Seamless Closing",
                    desc: "Our legal team handles all paperwork from offer to completion.",
                  },
                ].map((item) => (
                  <div key={item.step} className={`rounded-[6px] border p-5 sm:p-6 ${cardBg}`}>
                    <p
                      className="font-cormorant text-3xl font-light mb-3"
                      style={{ color: "#c9a84c" }}
                    >
                      {item.step}
                    </p>
                    <h4 className={`font-cormorant text-lg font-medium mb-2 ${textPrimary}`}>
                      {item.title}
                    </h4>
                    <p className={`font-dm text-sm leading-relaxed ${textMuted}`}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Section header */}
              <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                <div>
                  <h2 className={`font-cormorant text-3xl sm:text-4xl font-light ${textPrimary}`}>
                    {activeTab === "buy" ? "Properties for sale" : "Long-term rentals"}
                  </h2>
                  <p className={`font-dm text-sm mt-1 ${textMuted}`}>
                    {listings.length} properties available
                  </p>
                </div>
                <div className={`flex items-center gap-2 text-xs font-dm ${textMuted}`}>
                  <span className="shrink-0">Sort by:</span>
                  <select
                    className={`font-dm text-xs px-3 py-2 min-h-[36px] rounded border outline-none ${
                      isDark
                        ? "bg-[#161616] border-white/10 text-white"
                        : "bg-white border-black/10 text-[#0d0d0d]"
                    }`}
                  >
                    <option>Price (low–high)</option>
                    <option>Price (high–low)</option>
                    <option>Newest</option>
                  </select>
                </div>
              </div>

              {/* Grid: 1 col → 2 col tablet → 3 col desktop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {listings.map((listing) => (
                  <RealEstateCard key={listing.id} listing={listing} isDark={isDark} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ─── Sell CTA / Form ───────────────────────────────────── */}
      <section
        id="sell-form"
        className={`py-14 sm:py-20 lg:py-24 px-4 sm:px-6 border-t transition-colors ${
          isDark ? "bg-[#0d0d0d] border-white/5" : "bg-white border-black/5"
        }`}
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 sm:gap-16 items-start">
          {/* Left copy */}
          <div>
            <p
              className="font-dm text-xs tracking-[0.3em] uppercase mb-3 sm:mb-4"
              style={{ color: "#c9a84c" }}
            >
              Sell Your Property
            </p>
            <h2
              className={`font-cormorant text-3xl sm:text-4xl md:text-5xl font-light mb-4 sm:mb-6 ${textPrimary}`}
            >
              Sell with confidence.
            </h2>
            <p className={`font-dm text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 ${textMuted}`}>
              Marcus Real Estate provides expert guidance from valuation to completion. Our local
              knowledge, premium marketing, and established buyer network consistently delivers
              results above asking.
            </p>
            <div className="space-y-3 sm:space-y-4">
              {[
                { stat: "12 days", label: "Average time to first offer" },
                { stat: "€12k", label: "Average achieved over asking" },
                { stat: "98%", label: "Of listings sold within 90 days" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-3 sm:gap-4 pb-3 sm:pb-4 border-b ${
                    isDark ? "border-white/8" : "border-black/8"
                  }`}
                >
                  <p
                    className="font-cormorant text-xl sm:text-2xl font-semibold w-16 sm:w-20 shrink-0"
                    style={{ color: "#c9a84c" }}
                  >
                    {item.stat}
                  </p>
                  <p className={`font-dm text-sm ${textMuted}`}>{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div
            className={`rounded-[6px] border p-5 sm:p-8 ${
              isDark ? "bg-[#161616] border-white/8" : "bg-[#f8f6f1] border-black/8"
            }`}
          >
            <h3 className={`font-cormorant text-2xl font-medium mb-5 sm:mb-6 ${textPrimary}`}>
              Get a free property valuation
            </h3>
            <div className="space-y-4">
              {[
                { label: "Full name", key: "name", type: "text", placeholder: "John Smith" },
                { label: "Email", key: "email", type: "email", placeholder: "john@email.com" },
                { label: "Phone", key: "phone", type: "tel", placeholder: "+34 600 000 000" },
                {
                  label: "Asking price (approx.)",
                  key: "price",
                  type: "text",
                  placeholder: "e.g. €350,000",
                },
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
                    value={sellForm[field.key as keyof typeof sellForm]}
                    onChange={(e) =>
                      setSellForm((p) => ({ ...p, [field.key]: e.target.value }))
                    }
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
                  value={sellForm.propertyType}
                  onChange={(e) => setSellForm((p) => ({ ...p, propertyType: e.target.value }))}
                  className={`w-full font-dm text-sm px-4 py-3 min-h-[48px] rounded border outline-none transition-colors focus:border-[#c9a84c] ${
                    isDark
                      ? "bg-[#0d0d0d] border-white/10 text-white"
                      : "bg-white border-black/10 text-[#0d0d0d]"
                  }`}
                >
                  {["Apartment", "Villa", "Penthouse", "Studio", "Finca", "Commercial"].map((t) => (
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
                  Tell us about your property
                </label>
                <textarea
                  rows={3}
                  placeholder="Location, size, condition, any special features…"
                  value={sellForm.message}
                  onChange={(e) => setSellForm((p) => ({ ...p, message: e.target.value }))}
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
                Request free valuation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer strip ──────────────────────────────────────── */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-0">
            <span className="font-cormorant text-xl sm:text-2xl font-semibold tracking-widest uppercase text-white">
              MARCUS
            </span>
            <span
              className="font-cormorant text-xl sm:text-2xl font-semibold"
              style={{ color: "#c9a84c" }}
            >
              .
            </span>
          </div>
          <p className="font-dm text-xs sm:text-sm text-white/40 text-center">
            real-tenerife.com · Marcus Management Services · Tenerife, Spain
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            {["Holidays", "Owners", "Team"].map((l) => (
              <a
                key={l}
                href={`/${l.toLowerCase()}`}
                className="font-dm text-xs text-white/40 hover:text-white transition-colors min-h-[44px] flex items-center"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function RealEstateCard({
  listing,
  isDark,
}: {
  listing: (typeof realEstateListings)[0];
  isDark: boolean;
}) {
  const textPrimary = isDark ? "text-white" : "text-[#0d0d0d]";
  const textMuted = isDark ? "text-white/40" : "text-black/40";

  const formattedPrice =
    listing.type === "buy"
      ? `€${listing.price.toLocaleString()}`
      : `€${listing.price.toLocaleString()}/mo`;

  return (
    <div
      className={`group rounded-[6px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl border ${
        isDark
          ? "bg-[#161616] border-white/8 shadow-black/40"
          : "bg-white border-black/8 shadow-black/10"
      } shadow-lg`}
    >
      {/* Image placeholder */}
      <div
        className="relative h-44 sm:h-48 w-full overflow-hidden"
        style={{ backgroundColor: listing.bgColor }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 75%, #c9a84c 0%, transparent 50%), radial-gradient(circle at 75% 25%, white 0%, transparent 40%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-cormorant text-3xl italic opacity-20"
            style={{ color: "#c9a84c" }}
          >
            MARCUS.
          </span>
        </div>

        {listing.tag && (
          <div className="absolute top-3 left-3">
            <span className="font-dm text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#c9a84c]/20 text-[#c9a84c] border border-[#c9a84c]/30">
              {listing.tag}
            </span>
          </div>
        )}

        <div className="absolute top-3 right-3">
          <span
            className={`font-dm text-[10px] uppercase tracking-wider px-2 py-1 rounded-full ${
              listing.type === "buy"
                ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                : "bg-purple-500/20 text-purple-300 border border-purple-400/30"
            }`}
          >
            {listing.type === "buy" ? "For Sale" : "To Rent"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <p className={`font-cormorant text-2xl font-semibold mb-1 ${textPrimary}`}>
          {formattedPrice}
        </p>
        <p
          className="font-dm text-xs tracking-[0.15em] uppercase mb-1"
          style={{ color: "#c9a84c" }}
        >
          {listing.location}
        </p>
        <h3 className={`font-cormorant text-xl font-medium mb-3 ${textPrimary}`}>
          {listing.name}
        </h3>

        {/* Metadata */}
        <div className={`flex items-center gap-3 sm:gap-4 text-xs font-dm mb-4 flex-wrap ${textMuted}`}>
          <span className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 22V8a2 2 0 012-2h14a2 2 0 012 2v14" />
              <path d="M3 11h18" />
              <path d="M9 22v-4h6v4" />
            </svg>
            {listing.beds} bed{listing.beds > 1 ? "s" : ""}
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12h16M4 12a2 2 0 01-2-2V6h20v4a2 2 0 01-2 2M4 12v6a2 2 0 002 2h12a2 2 0 002-2v-6" />
            </svg>
            {listing.baths} bath{listing.baths > 1 ? "s" : ""}
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
            {listing.sqm} m²
          </span>
        </div>

        {/* CTA — full width, min-h 44px */}
        <button
          className="w-full font-dm text-sm py-3 min-h-[44px] rounded border transition-all hover:bg-[#c9a84c] hover:border-[#c9a84c] hover:text-[#0d0d0d]"
          style={{
            borderColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)",
            color: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)",
          }}
        >
          View property
        </button>
      </div>
    </div>
  );
}
