"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Vehicle } from "@/types/showroom";
import { formatIDR } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";

interface VehicleCardProps {
  vehicle: Vehicle;
  priority?: boolean;
}

export function VehicleCard({ vehicle, priority = false }: VehicleCardProps) {
  const isCar = vehicle.category === "car";
  const categoryLabel = isCar ? "Mobil" : "Motor";

  return (
    <GlassCard
      variant="light"
      hoverEffect={true}
      className="group flex flex-col h-full bg-white/80 border border-black/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
    >
      {/* Visual Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
        <Image
          src={vehicle.imageUrl}
          alt={vehicle.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradient vignette on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Category & Year Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isCar ? "bg-[#E11D2A]" : "bg-amber-400"
              }`}
            />
            {categoryLabel}
          </span>

          <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/90 backdrop-blur-md text-[#111113] font-semibold border border-white/40">
            {vehicle.year}
          </span>
        </div>

        {/* Bottom subtle brand watermark on image */}
        <div className="absolute bottom-3 left-4 z-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/70">
            {vehicle.brand}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 flex flex-col flex-1 justify-between gap-5 bg-white/70 backdrop-blur-sm">
        <div>
          <h3 className="font-display text-xl font-bold text-[#111113] tracking-tight group-hover:text-[#E11D2A] transition-colors leading-snug">
            {vehicle.name}
          </h3>

          {/* Specs Grid */}
          <div className="mt-4 grid grid-cols-2 gap-3 pt-3 border-t border-black/[0.06]">
            <div className="flex flex-col">
              <span className="text-[11px] uppercase tracking-wider text-[#55555A] font-mono">
                Tenaga
              </span>
              <span className="text-xs font-mono font-medium text-[#111113]">
                {vehicle.specs.power}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] uppercase tracking-wider text-[#55555A] font-mono">
                Jarak Tempuh
              </span>
              <span className="text-xs font-mono font-medium text-[#111113]">
                {vehicle.specs.mileage}
              </span>
            </div>

            <div className="col-span-2 text-[11px] font-mono text-[#55555A] truncate pt-1">
              {vehicle.specs.engine} • {vehicle.specs.transmission}
            </div>
          </div>
        </div>

        {/* Price & Action footer */}
        <div className="pt-4 border-t border-black/[0.08] flex items-center justify-between">
          <div>
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#55555A]">
              Harga Penawaran
            </span>
            <span className="text-base sm:text-lg font-mono font-bold text-[#E11D2A] tracking-tight">
              {formatIDR(vehicle.price)}
            </span>
          </div>

          <Link
            href={`/catalog/${vehicle.slug}`}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-black/[0.05] border border-black/10 text-[#111113] group-hover:bg-[#E11D2A] group-hover:text-white group-hover:border-[#E11D2A] transition-all duration-300"
            aria-label={`Lihat detail spesifikasi lengkap ${vehicle.name}`}
          >
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}

export default VehicleCard;
