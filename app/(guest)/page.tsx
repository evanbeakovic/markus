"use client";

import Navbar from "@/components/Navbar";
import { guestProperties } from "@/lib/mock-data";
import { useTheme } from "@/components/ThemeProvider";
import { useState } from "react";

const badgeStyles: Record<string, string> = {
  blue: "bg-blue-500/20 text-blue-300 border border-blue-400/30",
  green: "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30",
  gold: "bg-[#c9a84c]/20 text-[#c9a84c] border border-[#c9a84c]/30",
};

export default function GuestHomePage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [type, setType] = useState("Any");

  // Hero palette — switches with theme
  const heroBg = isDark ? "#0d0d0d" : "#f0ece2";
  const heroGridColor = isDark ? "#c9a84c" : "rgba(0,0,0,0.06)";
  const heroCircleColor = isDark ? "#c9a84c" : "rgba(0,0,0,0.15)";
  const heroGradientFrom = isDark ? "rgba(13,13,13,0.2)" : "rgba(240,236,226,0.2)";
  const heroGradientTo = isDark ? "#0d0d0d" : "#f0ece2";

  // Search bar palette
  const barBg = isDark ? "#161616" : "#ffffff";
  const barBorder = isDark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.10)";
  const fieldBorder = isDark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.08)";
  const labelColor = isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)";
  const inputColor = isDark ? "#ffffff" : "#0d0d0d";
  const optionBg = isDark ? "#161616" : "#ffffff";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-[#0d0d0d] text-white" : "bg-[#f8f6f1] text-[#0d0d0d]"
      }`}
    >
      <Navbar />

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden transition-colors duration-300"
        style={{ backgroundColor: heroBg }}
      >
        {/* Geometric grid overlay — gold in dark, faint black in light */}
        <div
          className="absolute inset-0"
          style={{
            opacity: isDark ? 0.07 : 1,
            backgroundImage: `
              linear-gradient(${heroGridColor} 1px, transparent 1px),
              linear-gradient(90deg, ${heroGridColor} 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Decorative circles */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,150vw)] h-[min(600px,150vw)] rounded-full pointer-events-none"
          style={{ border: `1px solid ${heroCircleColor}`, opacity: isDark ? 0.05 : 0.4 }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(900px,220vw)] h-[min(900px,220vw)] rounded-full pointer-events-none"
          style={{ border: `1px solid ${heroCircleColor}`, opacity: isDark ? 0.03 : 0.2 }}
        />

        {/* Gradient vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to bottom, ${heroGradientFrom}, transparent 40%, ${heroGradientTo})`,
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20 pb-8">
          <p
            className="font-dm text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6"
            style={{ color: "#c9a84c", opacity: isDark ? 0.8 : 1 }}
          >
            Marcus Management Services · Tenerife
          </p>
          {/* ── Headline: single line on desktop via calibrated clamp ── */}
          <h1
            className="font-cormorant italic mb-4 sm:mb-6 leading-none whitespace-nowrap"
            style={{
              fontSize: "clamp(1.75rem, 4.5vw, 3.5rem)",
              color: isDark ? "#ffffff" : "#1a1a1a",
            }}
          >
            Your perfect Tenerife escape.
          </h1>
          <p
            className="font-dm text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
            style={{ color: isDark ? "rgba(255,255,255,0.6)" : "rgba(26,26,26,0.65)" }}
          >
            Handpicked villas and apartments across Tenerife&apos;s finest locations — curated for
            discerning travellers who expect more.
          </p>
        </div>

        {/* ─── Floating search bar ─────────────────────────────── */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 pb-16 sm:pb-0">
          <div
            className="rounded-[6px] overflow-hidden shadow-2xl"
            style={{
              backgroundColor: barBg,
              border: `1px solid ${barBorder}`,
            }}
          >
            {/*
              Single flex container for ALL fields + button.
              - Mobile (flex-col): fields stack vertically, button full-width at bottom.
              - sm+ (flex-row): fields + button in one horizontal row.
              The Guests+Type wrapper uses `sm:contents` so they dissolve into
              the parent flex row at sm+, keeping them side-by-side on mobile.
            */}
            <div className="flex flex-col sm:flex-row">
              {/* Check In */}
              <div
                className="flex-1 flex flex-col px-4 py-3 min-h-[56px]"
                style={{ borderBottom: `1px solid ${fieldBorder}` }}
              >
                <label
                  className="font-dm text-[10px] tracking-[0.2em] uppercase mb-1"
                  style={{ color: labelColor }}
                >
                  Check In
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="font-dm text-sm bg-transparent outline-none"
                  style={{ color: inputColor }}
                />
              </div>

              {/* Check Out */}
              <div
                className="flex-1 flex flex-col px-4 py-3 min-h-[56px]"
                style={{
                  borderBottom: `1px solid ${fieldBorder}`,
                  borderLeft: `1px solid ${fieldBorder}`,
                }}
              >
                <label
                  className="font-dm text-[10px] tracking-[0.2em] uppercase mb-1"
                  style={{ color: labelColor }}
                >
                  Check Out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="font-dm text-sm bg-transparent outline-none"
                  style={{ color: inputColor }}
                />
              </div>

              {/*
                Guests + Type: flex row on mobile (side-by-side),
                sm:contents on desktop (dissolve → separate flex items in parent row).
              */}
              <div className="flex sm:contents">
                {/* Guests */}
                <div
                  className="flex-1 flex flex-col px-4 py-3 min-h-[56px]"
                  style={{
                    borderBottom: `1px solid ${fieldBorder}`,
                    borderLeft: `1px solid ${fieldBorder}`,
                    borderRight: `1px solid ${fieldBorder}`,
                  }}
                >
                  <label
                    className="font-dm text-[10px] tracking-[0.2em] uppercase mb-1"
                    style={{ color: labelColor }}
                  >
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="font-dm text-sm bg-transparent outline-none"
                    style={{ color: inputColor }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n} style={{ backgroundColor: optionBg }}>
                        {n} Guest{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Type */}
                <div
                  className="flex-1 flex flex-col px-4 py-3 min-h-[56px]"
                  style={{
                    borderBottom: `1px solid ${fieldBorder}`,
                    borderLeft: `1px solid ${fieldBorder}`,
                    borderRight: `1px solid ${fieldBorder}`,
                  }}
                >
                  <label
                    className="font-dm text-[10px] tracking-[0.2em] uppercase mb-1"
                    style={{ color: labelColor }}
                  >
                    Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="font-dm text-sm bg-transparent outline-none"
                    style={{ color: inputColor }}
                  >
                    {["Any", "Villa", "Apartment", "Penthouse", "Finca"].map((t) => (
                      <option key={t} value={t} style={{ backgroundColor: optionBg }}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/*
                Search button wrapper.
                - Mobile: p-2 padding, button is full-width.
                - sm+: sm:contents dissolves this div → button is a direct flex item,
                  self-stretch fills the full row height.
              */}
              <div className="p-2 sm:contents">
                <button
                  className="w-full sm:w-auto flex items-center justify-center gap-2 font-dm text-sm font-medium px-8 py-4 sm:py-0 min-h-[52px] sm:min-h-0 sm:self-stretch rounded-[4px] sm:rounded-none transition-all hover:opacity-90 active:scale-[0.98]"
                  style={{ backgroundColor: "#c9a84c", color: "#0d0d0d" }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator — hidden on short mobile screens */}
        <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-30">
          <span
            className="font-dm text-[10px] tracking-[0.2em] uppercase"
            style={{ color: isDark ? "white" : "#1a1a1a" }}
          >
            Scroll
          </span>
          <div
            className="w-px h-8"
            style={{ backgroundColor: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.3)" }}
          />
        </div>
      </section>

      {/* ─── Property Grid ─────────────────────────────────────── */}
      <section
        className={`py-14 sm:py-20 lg:py-24 px-4 sm:px-6 transition-colors ${
          isDark ? "bg-[#0d0d0d]" : "bg-[#f8f6f1]"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <p
                className="font-dm text-xs tracking-[0.3em] uppercase mb-2 sm:mb-3"
                style={{ color: "#c9a84c" }}
              >
                Our Collection
              </p>
              <h2
                className={`font-cormorant text-3xl sm:text-4xl md:text-5xl font-light ${
                  isDark ? "text-white" : "text-[#0d0d0d]"
                }`}
              >
                Handpicked properties
              </h2>
            </div>
            <p
              className={`font-dm text-sm max-w-xs ${
                isDark ? "text-white/50" : "text-black/50"
              }`}
            >
              Every property personally vetted for quality, comfort, and location.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {guestProperties.map((property) => (
              <PropertyCard key={property.id} property={property} isDark={isDark} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ────────────────────────────────────────── */}
      <section
        className={`py-14 sm:py-20 lg:py-24 px-4 sm:px-6 text-center border-t ${
          isDark ? "border-white/5 bg-[#0d0d0d]" : "border-black/5 bg-[#f8f6f1]"
        }`}
      >
        <p
          className="font-dm text-xs tracking-[0.3em] uppercase mb-3 sm:mb-4"
          style={{ color: "#c9a84c" }}
        >
          Property Owners
        </p>
        <h2
          className={`font-cormorant text-3xl sm:text-4xl md:text-5xl font-light mb-4 sm:mb-6 ${
            isDark ? "text-white" : "text-[#0d0d0d]"
          }`}
        >
          Own a property in Tenerife?
        </h2>
        <p
          className={`font-dm text-sm sm:text-base max-w-lg mx-auto mb-6 sm:mb-8 ${
            isDark ? "text-white/50" : "text-black/50"
          }`}
        >
          Let Marcus manage it — from photography to guest experience. Average occupancy of 94%.
        </p>
        <a
          href="/owners"
          className="inline-flex font-dm text-sm font-medium px-8 py-3.5 min-h-[48px] rounded text-[#0d0d0d] transition-all hover:opacity-90 active:scale-95 items-center justify-center"
          style={{ backgroundColor: "#c9a84c" }}
        >
          Get a free valuation
        </a>
      </section>
    </div>
  );
}

function PropertyCard({
  property,
  isDark,
}: {
  property: (typeof guestProperties)[0];
  isDark: boolean;
}) {
  return (
    <div
      className={`group rounded-[6px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
        isDark ? "bg-[#161616] shadow-black/40" : "bg-white shadow-black/10"
      } shadow-lg`}
    >
      <div
        className="relative h-48 sm:h-52 w-full overflow-hidden"
        style={{ backgroundColor: property.bgColor }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 70%, #c9a84c 0%, transparent 50%), radial-gradient(circle at 70% 30%, white 0%, transparent 40%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-cormorant text-4xl italic opacity-20"
            style={{ color: "#c9a84c" }}
          >
            MARCUS.
          </span>
        </div>
        <div className="absolute top-3 left-3">
          <span
            className={`font-dm text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full ${
              badgeStyles[property.badgeColor]
            }`}
          >
            {property.badge}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <p
          className="font-dm text-xs tracking-[0.2em] uppercase mb-1.5"
          style={{ color: "#c9a84c" }}
        >
          {property.location}
        </p>
        <h3
          className={`font-cormorant text-xl font-medium mb-3 ${
            isDark ? "text-white" : "text-[#0d0d0d]"
          }`}
        >
          {property.name}
        </h3>

        <div
          className={`flex items-center gap-3 sm:gap-4 text-xs font-dm mb-4 flex-wrap ${
            isDark ? "text-white/40" : "text-black/40"
          }`}
        >
          <span className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 22V8a2 2 0 012-2h14a2 2 0 012 2v14" />
              <path d="M3 11h18" />
              <path d="M9 22v-4h6v4" />
            </svg>
            {property.beds} beds
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87" />
              <path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
            {property.guests} guests
          </span>
          {property.amenities.slice(0, 1).map((a) => (
            <span key={a} className="flex items-center gap-1.5">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {a}
            </span>
          ))}
        </div>

        <div
          className={`flex items-center justify-between pt-4 border-t ${
            isDark ? "border-white/8" : "border-black/8"
          }`}
        >
          <div>
            <span
              className={`font-cormorant text-2xl font-semibold ${
                isDark ? "text-white" : "text-[#0d0d0d]"
              }`}
            >
              €{property.pricePerNight}
            </span>
            <span
              className={`font-dm text-xs ml-1 ${isDark ? "text-white/40" : "text-black/40"}`}
            >
              / night
            </span>
          </div>
          <button
            className="font-dm text-xs font-medium px-4 py-2.5 min-h-[44px] rounded border transition-all hover:bg-[#c9a84c] hover:border-[#c9a84c] hover:text-[#0d0d0d]"
            style={{
              borderColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)",
              color: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)",
            }}
          >
            View details
          </button>
        </div>
      </div>
    </div>
  );
}
