"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { featuredVehicles } from "@/data/mockData";
import { VehicleCard } from "@/components/ui/VehicleCard";
import { GlassButton } from "@/components/ui/GlassButton";

export function FeaturedCatalog() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: true,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const displayVehicles = featuredVehicles.slice(0, 10);

  return (
    <section
      id="catalog"
      className="w-full bg-[#F4F4F2] text-[#111113] py-24 px-6 md:px-12 overflow-hidden border-t border-black/[0.05]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111113]">
              Curated Inventory
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#4A4A4F] max-w-xl font-body leading-relaxed">
              Koleksi mahakarya terbatas. Setiap kendaraan melewati inspeksi
              teknis 150 titik dan sertifikasi rekam jejak resmi.
            </p>
          </div>

          {/* Slider Prev / Next Navigation Buttons */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Geser ke unit sebelumnya"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-white border border-black/10 text-[#111113] shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Geser ke unit berikutnya"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-white border border-black/10 text-[#111113] shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embla Carousel Slider */}
        <div className="overflow-hidden -mx-6 px-6 md:-mx-12 md:px-12" ref={emblaRef}>
          <div className="flex gap-6 pb-4">
            {displayVehicles.map((vehicle, idx) => (
              <div
                key={vehicle.id}
                className="flex-[0_0_85%] sm:flex-[0_0_46%] lg:flex-[0_0_31%] min-w-0"
              >
                <VehicleCard vehicle={vehicle} priority={idx < 3} />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA to /catalog */}
        <div className="mt-14 flex justify-center">
          <Link href="/catalog">
            <GlassButton
              variant="primary"
              size="lg"
              className="px-8 shadow-[0_12px_28px_rgba(225,29,42,0.25)]"
            >
              <span>Lihat Seluruh Koleksi (10 Unit)</span>
              <ArrowRight size={18} aria-hidden="true" />
            </GlassButton>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedCatalog;
