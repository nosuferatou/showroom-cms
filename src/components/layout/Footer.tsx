"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#0A0A0C] text-[#F4F4F2] border-t border-white/10 pt-16 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg liquid-glass-dark border border-white/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="w-4 h-4 text-white">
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
              <span className="font-display font-bold text-lg tracking-tight text-white uppercase">
                AURA Automotive
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#9B9BA1] max-w-sm font-body leading-relaxed">
              Koleksi mahakarya otomotif performa tinggi dan motor sport eksklusif.
              Dikelola dengan standar ketat kurasi Swiss Editorial dan transparansi mutlak.
            </p>

            <div className="pt-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E11D2A] block">
                Sanctuary Showroom • Jakarta Selatan
              </span>
            </div>
          </div>

          {/* Nav Links Column 1 */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/50 block">
              Navigasi Koleksi
            </span>
            <ul className="space-y-2 text-sm text-[#9B9BA1]">
              <li>
                <a
                  href="#catalog"
                  className="hover:text-white transition-colors"
                >
                  Featured Vehicles
                </a>
              </li>
              <li>
                <Link href="/catalog" className="hover:text-white transition-colors">
                  Katalog Lengkap
                </Link>
              </li>
              <li>
                <a
                  href="#journal"
                  className="hover:text-white transition-colors"
                >
                  Automotive Journal
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Konsultasi Privat
                </a>
              </li>
            </ul>
          </div>

          {/* Nav Links Column 2 */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/50 block">
              Concierge & Desk
            </span>
            <ul className="space-y-2 text-sm text-[#9B9BA1]">
              <li>
                <a
                  href="mailto:concierge@aurashowroom.com"
                  className="hover:text-white transition-colors font-mono text-xs"
                >
                  concierge@aurashowroom.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors font-mono text-xs"
                >
                  WhatsApp: +62 812-3456-7890
                </a>
              </li>
              <li className="text-xs text-[#9B9BA1] pt-1">
                Senin sampai Sabtu: 09:00 - 19:00 WIB
              </li>
            </ul>
          </div>

          {/* Back to top button */}
          <div className="lg:col-span-1 flex lg:justify-end items-start">
            <button
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              className="w-10 h-10 rounded-full liquid-glass-pill border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 transition-all cursor-pointer"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Editorial Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#6E6E73]">
          <p>© {new Date().getFullYear()} AURA Automotive Sanctuary. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">
              Privacy Notice
            </span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">
              Terms of Inspection
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
