"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

const portalLinks = [
  { label: "Holidays", href: "/" },
  { label: "Real Estate", href: "/realestate" },
  { label: "Owners", href: "/owners" },
  { label: "Team", href: "/admin" },
];

const navLinks = [
  { label: "Properties", href: "/" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === "dark";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        isDark
          ? "bg-[#0d0d0d]/95 border-white/10"
          : "bg-white/95 border-black/10"
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0 shrink-0">
          <span
            className="font-cormorant text-xl sm:text-2xl font-semibold tracking-widest uppercase"
            style={{ color: isDark ? "#f8f6f1" : "#0d0d0d" }}
          >
            MARCUS
          </span>
          <span
            className="font-cormorant text-xl sm:text-2xl font-semibold"
            style={{ color: "#c9a84c" }}
          >
            .
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-dm text-sm tracking-wide transition-colors ${
                isDark
                  ? "text-white/70 hover:text-white"
                  : "text-black/60 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side — desktop */}
        <div className="hidden md:flex items-center gap-3">
          {/* Portal switcher */}
          <div
            className={`flex items-center gap-1 text-xs font-dm border rounded px-3 py-1.5 ${
              isDark
                ? "border-white/15 text-white/50"
                : "border-black/15 text-black/50"
            }`}
          >
            {portalLinks.map((p, i) => (
              <span key={p.href} className="flex items-center gap-1">
                <Link
                  href={p.href}
                  className={`transition-colors hover:text-[#c9a84c] ${
                    pathname === p.href ? "text-[#c9a84c]" : ""
                  }`}
                >
                  {p.label}
                </Link>
                {i < portalLinks.length - 1 && (
                  <span className="opacity-30 text-xs">|</span>
                )}
              </span>
            ))}
          </div>

          {/* Theme toggle — desktop */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`w-9 h-9 rounded flex items-center justify-center transition-colors ${
              isDark
                ? "border border-white/15 text-white/70 hover:text-white hover:border-white/30"
                : "border border-black/15 text-black/60 hover:text-black hover:border-black/30"
            }`}
          >
            <ThemeIcon isDark={isDark} />
          </button>

          {/* CTA */}
          <Link
            href="/owners"
            className="font-dm text-sm px-4 py-2 rounded text-[#0d0d0d] font-medium tracking-wide transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "#c9a84c" }}
          >
            List a property
          </Link>
        </div>

        {/* Mobile right: theme toggle + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`w-11 h-11 rounded flex items-center justify-center transition-colors ${
              isDark
                ? "text-white/60"
                : "text-black/60"
            }`}
          >
            <ThemeIcon isDark={isDark} />
          </button>
          <button
            className={`w-11 h-11 flex flex-col items-center justify-center gap-[5px] ${
              isDark ? "text-white" : "text-black"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 transition-all duration-200 ${isDark ? "bg-white" : "bg-black"} ${
                mobileOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 transition-all duration-200 ${isDark ? "bg-white" : "bg-black"} ${
                mobileOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 transition-all duration-200 ${isDark ? "bg-white" : "bg-black"} ${
                mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <div
        className={`md:hidden border-t overflow-hidden transition-all duration-300 ${
          isDark ? "bg-[#0d0d0d] border-white/10" : "bg-white border-black/10"
        } ${mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-4 pb-6 pt-2 flex flex-col">
          {/* Primary nav links */}
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`font-dm text-base py-3 min-h-[44px] flex items-center border-b transition-colors ${
                isDark
                  ? "text-white/70 border-white/5 hover:text-white"
                  : "text-black/60 border-black/5 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Portal switcher */}
          <div className="pt-4 pb-2">
            <p
              className={`font-dm text-[10px] tracking-[0.2em] uppercase mb-2 ${
                isDark ? "text-white/30" : "text-black/30"
              }`}
            >
              Portals
            </p>
            <div className="grid grid-cols-2 gap-2">
              {portalLinks.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-dm text-sm min-h-[44px] flex items-center px-3 rounded transition-colors ${
                    pathname === p.href
                      ? "text-[#c9a84c] bg-[#c9a84c]/10"
                      : isDark
                      ? "text-white/60 hover:text-white hover:bg-white/5"
                      : "text-black/60 hover:text-black hover:bg-black/5"
                  }`}
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Link
            href="/owners"
            className="mt-3 w-full font-dm text-sm font-medium px-4 py-3 min-h-[48px] rounded text-[#0d0d0d] text-center flex items-center justify-center"
            style={{ backgroundColor: "#c9a84c" }}
            onClick={() => setMobileOpen(false)}
          >
            List a property
          </Link>
        </div>
      </div>
    </header>
  );
}

function ThemeIcon({ isDark }: { isDark: boolean }) {
  return isDark ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
