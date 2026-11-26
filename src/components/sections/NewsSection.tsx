"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Tag } from "lucide-react";
import { latestNews } from "@/data/mockData";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

export function NewsSection() {
  return (
    <section
      id="journal"
      className="w-full bg-[#F4F4F2] text-[#111113] py-24 px-6 md:px-12 border-t border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111113]">
              Dispatches & Engineering
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#4A4A4F] max-w-xl font-body leading-relaxed">
              Ulasan mendalam, wawasan sirkuit balap, dan pergerakan teknologi
              hypercar langsung dari meja redaksi editorial kami.
            </p>
          </div>

          <div className="hidden md:block">
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#55555A]">
              Volume 08 • Edisi 2026
            </span>
          </div>
        </div>

        {/* 3-Column Editorial News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestNews.map((article) => (
            <GlassCard
              key={article.id}
              variant="light"
              hoverEffect={true}
              className="group flex flex-col h-full bg-white/80 border border-black/[0.08] shadow-[0_10px_35px_rgba(0,0,0,0.05)] overflow-hidden"
            >
              {/* 16:9 Image Cover */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Category Pill Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                    <Tag size={10} className="text-[#E11D2A]" aria-hidden="true" />
                    {article.category}
                  </span>
                </div>
              </div>

              {/* News Body */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-4 bg-white/70 backdrop-blur-sm">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#55555A] mb-3">
                    <Calendar size={12} aria-hidden="true" />
                    <span>{article.publishedAt}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#111113] tracking-tight group-hover:text-[#E11D2A] transition-colors leading-snug line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-[#4A4A4F] line-clamp-3 leading-relaxed font-body">
                    {article.excerpt}
                  </p>
                </div>

                {/* Read Article Link */}
                <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                  <Link
                    href={`/news/${article.slug}`}
                    className="text-xs font-mono font-medium tracking-wide text-[#111113] group-hover:text-[#E11D2A] transition-colors inline-flex items-center gap-2"
                    aria-label={`Baca artikel: ${article.title}`}
                  >
                    <span>Baca Artikel</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Bottom CTA to /news */}
        <div className="mt-14 flex justify-center">
          <Link href="/news">
            <GlassButton
              variant="glass-light"
              size="lg"
              className="px-8 border border-black/15 shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:bg-black hover:text-white"
            >
              <span>Buka Seluruh Arsip Jurnal</span>
              <ArrowRight size={18} aria-hidden="true" />
            </GlassButton>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NewsSection;
