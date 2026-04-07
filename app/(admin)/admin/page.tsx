"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { adminBookings } from "@/lib/mock-data";

const navItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: "reservations",
    label: "Reservations",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: "properties",
    label: "Properties",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 22V9.5L12 3l9 6.5V22" />
        <rect x="9" y="14" width="6" height="8" />
      </svg>
    ),
  },
  {
    id: "owners",
    label: "Owners",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    id: "guests",
    label: "Guests",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: "chat",
    label: "Team Chat",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    badge: 3,
  },
  {
    id: "financials",
    label: "Financials",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
];

const kpis = [
  {
    label: "Active Bookings",
    value: "47",
    delta: "+12%",
    positive: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    label: "Revenue June",
    value: "€38,420",
    delta: "+8.4%",
    positive: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
  {
    label: "Properties",
    value: "214",
    delta: "+3",
    positive: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 22V9.5L12 3l9 6.5V22" />
        <rect x="9" y="14" width="6" height="8" />
      </svg>
    ),
  },
  {
    label: "Occupancy",
    value: "91%",
    delta: "-2.1%",
    positive: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
  },
];

const statusConfig: Record<string, { label: string; classes: string }> = {
  confirmed: {
    label: "Confirmed",
    classes: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
  },
  checkin_today: {
    label: "Check-in today",
    classes: "bg-blue-500/15 text-blue-400 border border-blue-500/20",
  },
  pending: {
    label: "Pending",
    classes: "bg-[#c9a84c]/15 text-[#c9a84c] border border-[#c9a84c]/20",
  },
};

export default function AdminPage() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [activeNav, setActiveNav] = useState("dashboard");
  // Mobile sidebar state — closed by default
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarBg = isDark ? "bg-[#0d0d0d] border-white/8" : "bg-white border-black/8";
  const mainBg = isDark ? "bg-[#0d0d0d]" : "bg-[#f8f6f1]";
  const topbarBg = isDark ? "bg-[#0d0d0d]/95 border-white/8" : "bg-white/95 border-black/8";
  const cardBg = isDark ? "bg-[#161616] border-white/8" : "bg-white border-black/8";
  const textPrimary = isDark ? "text-white" : "text-[#0d0d0d]";
  const textMuted = isDark ? "text-white/40" : "text-black/40";

  const SidebarContents = () => (
    <>
      {/* Logo */}
      <div
        className={`h-16 flex items-center px-5 shrink-0 border-b ${
          isDark ? "border-white/8" : "border-black/8"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-0"
          onClick={() => setSidebarOpen(false)}
        >
          <span
            className={`font-cormorant text-xl font-semibold tracking-widest uppercase ${textPrimary}`}
          >
            MARCUS
          </span>
          <span className="font-cormorant text-xl font-semibold" style={{ color: "#c9a84c" }}>
            .
          </span>
        </Link>
        {/* Close button — mobile only */}
        <button
          onClick={() => setSidebarOpen(false)}
          className={`ml-auto md:hidden w-8 h-8 flex items-center justify-center rounded transition-colors ${
            isDark ? "text-white/50 hover:text-white" : "text-black/50 hover:text-black"
          }`}
          aria-label="Close menu"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveNav(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-[6px] mb-0.5 text-left transition-all relative ${
                isActive
                  ? "bg-[#c9a84c]/10 text-[#c9a84c]"
                  : isDark
                  ? "text-white/50 hover:text-white hover:bg-white/5"
                  : "text-black/50 hover:text-black hover:bg-black/5"
              }`}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
                  style={{ backgroundColor: "#c9a84c" }}
                />
              )}
              <span className={isActive ? "text-[#c9a84c]" : ""}>{item.icon}</span>
              <span className="font-dm text-[13px] font-medium flex-1">{item.label}</span>
              {item.badge && (
                <span
                  className="font-dm text-[10px] font-semibold px-1.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: "#c9a84c" }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar footer */}
      <div className={`p-4 border-t shrink-0 ${isDark ? "border-white/8" : "border-black/8"}`}>
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-dm font-medium text-[#0d0d0d] shrink-0"
            style={{ backgroundColor: "#c9a84c" }}
          >
            AM
          </div>
          <div>
            <p className={`font-dm text-xs font-medium ${textPrimary}`}>Admin User</p>
            <p className={`font-dm text-[10px] ${textMuted}`}>Manager</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className={`flex h-screen overflow-hidden ${isDark ? "bg-[#0d0d0d]" : "bg-[#f8f6f1]"}`}>
      {/* ─── Mobile backdrop overlay ────────────────────────────── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ─── Sidebar ────────────────────────────────────────────── */}
      {/* Desktop: static in flow. Mobile: fixed overlay sliding in from left */}
      <aside
        className={`
          fixed md:static inset-y-0 left-0 z-40
          w-[240px] md:w-[200px] shrink-0
          flex flex-col border-r h-full
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          ${sidebarBg}
        `}
      >
        <SidebarContents />
      </aside>

      {/* ─── Main ───────────────────────────────────────────────── */}
      <div className={`flex-1 flex flex-col overflow-hidden min-w-0 ${mainBg}`}>
        {/* Top bar */}
        <div
          className={`h-14 sm:h-16 flex items-center justify-between px-4 sm:px-6 border-b backdrop-blur-md shrink-0 ${topbarBg}`}
        >
          {/* Left: hamburger (mobile) + title */}
          <div className="flex items-center gap-3">
            {/* Hamburger — mobile only */}
            <button
              onClick={() => setSidebarOpen(true)}
              className={`md:hidden w-10 h-10 flex items-center justify-center rounded transition-colors ${
                isDark ? "text-white/70 hover:text-white" : "text-black/60 hover:text-black"
              }`}
              aria-label="Open menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div>
              <h1 className={`font-cormorant text-xl sm:text-2xl font-medium ${textPrimary}`}>
                Dashboard
              </h1>
              <p className={`font-dm text-[11px] sm:text-xs hidden sm:block ${textMuted}`}>
                Good morning — here&apos;s an overview of today
              </p>
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded flex items-center justify-center border transition-colors ${
                isDark
                  ? "border-white/10 text-white/50 hover:text-white"
                  : "border-black/10 text-black/50 hover:text-black"
              }`}
            >
              {isDark ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Export — hidden on smallest mobile */}
            <button
              className={`hidden sm:flex font-dm text-sm px-3 sm:px-4 py-2 min-h-[36px] rounded border transition-colors ${
                isDark
                  ? "border-white/15 text-white/60 hover:text-white"
                  : "border-black/15 text-black/60 hover:text-black"
              }`}
            >
              Export
            </button>

            {/* Add property — shortened on mobile */}
            <button
              className="font-dm text-sm font-medium px-3 sm:px-4 py-2 min-h-[36px] rounded text-[#0d0d0d] hover:opacity-90 transition-all whitespace-nowrap"
              style={{ backgroundColor: "#c9a84c" }}
            >
              <span className="hidden sm:inline">+ Add property</span>
              <span className="sm:hidden">+ Add</span>
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 lg:space-y-8">
          {/* ─── KPI Cards — 2 cols always, 4 on lg ─────────────── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className={`rounded-[6px] border p-4 sm:p-5 ${cardBg}`}>
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className={`${textMuted}`}>{kpi.icon}</div>
                  <span
                    className={`font-dm text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full ${
                      kpi.positive
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {kpi.delta}
                  </span>
                </div>
                <p className={`font-cormorant text-2xl sm:text-3xl font-semibold mb-1 ${textPrimary}`}>
                  {kpi.value}
                </p>
                <p className={`font-dm text-[11px] sm:text-xs ${textMuted}`}>{kpi.label}</p>
              </div>
            ))}
          </div>

          {/* ─── Bookings table ─────────────────────────────────── */}
          <div className={`rounded-[6px] border ${cardBg}`}>
            <div
              className={`flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b ${
                isDark ? "border-white/8" : "border-black/8"
              }`}
            >
              <div>
                <h2 className={`font-cormorant text-lg sm:text-xl font-medium ${textPrimary}`}>
                  Recent Bookings
                </h2>
                <p className={`font-dm text-[11px] sm:text-xs mt-0.5 ${textMuted}`}>
                  Showing 5 of 47 active bookings
                </p>
              </div>
              <button
                className={`font-dm text-xs px-3 py-1.5 min-h-[36px] rounded border transition-colors ${
                  isDark
                    ? "border-white/10 text-white/40 hover:text-white"
                    : "border-black/10 text-black/40 hover:text-black"
                }`}
              >
                View all
              </button>
            </div>

            {/* Table — horizontally scrollable on mobile */}
            <div className="overflow-x-auto">
              <table className="w-full" style={{ minWidth: "600px" }}>
                <thead>
                  <tr className={`border-b ${isDark ? "border-white/5" : "border-black/5"}`}>
                    {["Guest", "Property", "Dates", "Value", "Status"].map((col) => (
                      <th
                        key={col}
                        className={`font-dm text-[10px] tracking-[0.15em] uppercase text-left px-4 sm:px-6 py-3 ${textMuted}`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {adminBookings.map((booking, i) => (
                    <tr
                      key={booking.id}
                      className={`border-b transition-colors cursor-pointer ${
                        isDark ? "border-white/5 hover:bg-white/[0.02]" : "border-black/5 hover:bg-black/[0.02]"
                      } ${i === adminBookings.length - 1 ? "border-b-0" : ""}`}
                    >
                      <td className="px-4 sm:px-6 py-3 sm:py-4">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-[11px] font-dm font-semibold text-[#0d0d0d] shrink-0"
                            style={{ backgroundColor: "#c9a84c" }}
                          >
                            {booking.guest
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <span className={`font-dm text-sm whitespace-nowrap ${textPrimary}`}>
                            {booking.guest}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4">
                        <span className={`font-dm text-sm whitespace-nowrap ${textPrimary}`}>
                          {booking.property}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4">
                        <span className={`font-dm text-sm whitespace-nowrap ${textMuted}`}>
                          {booking.checkIn} → {booking.checkOut}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4">
                        <span className={`font-cormorant text-lg font-semibold ${textPrimary}`}>
                          {booking.value}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4">
                        <span
                          className={`font-dm text-xs px-2 sm:px-2.5 py-1 rounded-full whitespace-nowrap ${
                            statusConfig[booking.status].classes
                          }`}
                        >
                          {statusConfig[booking.status].label}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ─── Bottom row ─────────────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Quick stats */}
            <div className={`rounded-[6px] border p-4 sm:p-6 ${cardBg}`}>
              <h3 className={`font-cormorant text-lg font-medium mb-4 ${textPrimary}`}>
                This Month
              </h3>
              <div className="space-y-3">
                {[
                  { label: "New bookings", value: "14", bar: 65 },
                  { label: "Check-outs", value: "11", bar: 50 },
                  { label: "Cancellations", value: "2", bar: 10 },
                  { label: "Maintenance requests", value: "5", bar: 25 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-dm text-xs ${textMuted}`}>{item.label}</span>
                      <span className={`font-dm text-sm font-medium ${textPrimary}`}>
                        {item.value}
                      </span>
                    </div>
                    <div className={`h-1 rounded-full ${isDark ? "bg-white/8" : "bg-black/8"}`}>
                      <div
                        className="h-1 rounded-full"
                        style={{ width: `${item.bar}%`, backgroundColor: "#c9a84c" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top properties */}
            <div className={`rounded-[6px] border p-4 sm:p-6 ${cardBg}`}>
              <h3 className={`font-cormorant text-lg font-medium mb-4 ${textPrimary}`}>
                Top Properties by Revenue
              </h3>
              <div className="space-y-3">
                {[
                  { name: "Finca El Drago", revenue: "€8,400", nights: 20 },
                  { name: "Penthouse San Marco", revenue: "€6,090", nights: 21 },
                  { name: "Villa del Mar Azul", revenue: "€4,625", nights: 25 },
                  { name: "Casa Teide", revenue: "€3,625", nights: 25 },
                  { name: "Suite Atlántico", revenue: "€3,150", nights: 18 },
                ].map((p, i) => (
                  <div key={p.name} className="flex items-center gap-2 sm:gap-3">
                    <span className={`font-dm text-xs w-4 text-center shrink-0 ${textMuted}`}>
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className={`font-dm text-sm truncate block ${textPrimary}`}>
                        {p.name}
                      </span>
                    </div>
                    <span className={`font-dm text-xs shrink-0 ${textMuted}`}>{p.nights}n</span>
                    <span className={`font-cormorant text-base font-semibold shrink-0 ${textPrimary}`}>
                      {p.revenue}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
