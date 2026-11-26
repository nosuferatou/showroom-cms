"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Katalog", href: "#catalog" },
  { label: "Jurnal", href: "#journal" },
  { label: "Konsultasi", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("Katalog");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 md:px-12",
        isScrolled
          ? "py-3 bg-[#0A0A0C]/70 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link
          href="/"
          aria-label="AURA Automotive Beranda"
          className="group flex items-center gap-3 text-white transition-opacity hover:opacity-90"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl liquid-glass-dark border border-white/20 group-hover:border-[#E11D2A]/60 transition-colors">
            {/* Minimalist automotive emblem */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-105"
            >
              <path
                d="M3 13.5L12 4.5L21 13.5L12 18L3 13.5Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 9.5V14.5"
                stroke="#E11D2A"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-tight text-base uppercase text-[#F4F4F2]">
              AURA
            </span>
            <span className="text-[11px] tracking-[0.2em] font-mono text-[#9B9BA1] uppercase -mt-0.5">
              Automotive
            </span>
          </div>
        </Link>

        {/* Desktop Nav Tabs with Pill Animation */}
        <nav className="hidden md:flex items-center gap-1 liquid-glass-pill p-1 border border-white/15" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const isActive = activeTab === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveTab(item.label)}
                className={cn(
                  "relative px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 z-10",
                  isActive ? "text-white" : "text-[#9B9BA1] hover:text-[#F4F4F2]"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-white/15 border border-white/25 shadow-inner"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Concierge Desk Direct Anchor */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="text-xs font-mono tracking-wider text-[#F4F4F2]/80 hover:text-[#E11D2A] transition-colors uppercase flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2A]" aria-hidden="true" />
            <span>Private Desk</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu navigasi"}
          aria-expanded={mobileMenuOpen}
          className="md:hidden liquid-glass-pill p-2 text-white border border-white/20"
        >
          {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 liquid-glass-dark rounded-2xl p-4 border border-white/15 space-y-2"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm text-[#F4F4F2] hover:text-[#E11D2A] transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
