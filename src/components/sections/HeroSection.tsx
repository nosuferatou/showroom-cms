"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";

const HeroAmbientScene = dynamic(
  () => import("@/components/canvas/HeroAmbientScene"),
  { ssr: false }
);

export function HeroSection() {
  const headlineWords = [
    "The",
    "Art",
    "of",
    "Performance",
    "&",
    "Precision.",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const scrollToCatalog = () => {
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0A0A0C] text-[#F4F4F2] pt-28 pb-12 px-6 md:px-12">
      {/* Background Hero Imagery with Cinematic Dark Vignette */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=2400&q=85"
          alt="Aura Automotive Showroom Heritage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 scale-105 transition-transform duration-1000 ease-out"
        />

        {/* Multi-layered Editorial Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0A0A0C]/40 to-[#0A0A0C]" />
      </div>

      {/* Non-blocking 3D Ambient WebGL Canvas */}
      <HeroAmbientScene />

      {/* Main Content Layer */}
      <div className="relative z-20 max-w-5xl mx-auto w-full my-auto flex flex-col items-start text-left">
        {/* Staggered Staccato Headline */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.03em] leading-[1.02] text-[#F4F4F2] mb-6 max-w-4xl"
        >
          {headlineWords.map((word, idx) => (
            <motion.span
              key={idx}
              variants={wordVariants}
              className={
                word === "Performance" || word === "Precision."
                  ? "inline-block mr-3 md:mr-5 text-[#E11D2A]"
                  : "inline-block mr-3 md:mr-5"
              }
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Editorial Sub-copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-base sm:text-lg md:text-xl text-[#9B9BA1] max-w-2xl leading-relaxed mb-10"
        >
          Kurasi mahakarya otomotif Eropa dan Jepang. Setiap unit melewati inspeksi
          menyeluruh untuk memastikan orisinalitas, integritas sasis, dan performa puncak.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-4"
        >
          <GlassButton
            variant="primary"
            size="lg"
            onClick={scrollToCatalog}
            className="group"
          >
            <span>Eksplorasi Katalog</span>
            <ArrowDown
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </GlassButton>

          <a href="#contact">
            <GlassButton variant="glass-dark" size="lg">
              <span>Konsultasi Privat</span>
            </GlassButton>
          </a>
        </motion.div>
      </div>

      {/* Bottom Editorial Specs Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative z-20 max-w-7xl mx-auto w-full pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-left"
      >
        <div>
          <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#9B9BA1] mb-1">
            Studio & Atelier
          </span>
          <span className="font-mono text-lg sm:text-xl font-semibold text-[#F4F4F2] tracking-tight">
            Jakarta Selatan
          </span>
        </div>
        <div>
          <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#9B9BA1] mb-1">
            Kategori Unit
          </span>
          <span className="font-mono text-lg sm:text-xl font-semibold text-[#F4F4F2] tracking-tight">
            Mobil & Hyperbike
          </span>
        </div>
        <div>
          <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#9B9BA1] mb-1">
            Protokol Inspeksi
          </span>
          <span className="font-mono text-lg sm:text-xl font-semibold text-[#F4F4F2] tracking-tight">
            Audit Pabrikan Resmi
          </span>
        </div>
        <div>
          <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#9B9BA1] mb-1">
            Akses Kunjungan
          </span>
          <span className="font-mono text-lg sm:text-xl font-semibold text-[#E11D2A] tracking-tight">
            Private Appointment
          </span>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
