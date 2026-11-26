"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variant?: "dark" | "light";
  className?: string;
  hoverEffect?: boolean;
}

export function GlassCard({
  children,
  variant = "dark",
  className,
  hoverEffect = true,
  ...props
}: GlassCardProps) {
  const isDark = variant === "dark";

  return (
    <motion.div
      whileHover={
        hoverEffect
          ? {
              y: -4,
              transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
            }
          : undefined
      }
      className={cn(
        "relative rounded-3xl overflow-hidden transition-colors duration-300",
        isDark ? "liquid-glass-dark text-[#F4F4F2]" : "liquid-glass-light text-[#111113]",
        className
      )}
      {...props}
    >
      {/* Specular top sheen accent */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[1px]",
          isDark
            ? "bg-gradient-to-r from-transparent via-white/40 to-transparent"
            : "bg-gradient-to-r from-transparent via-white/90 to-transparent"
        )}
      />
      {children}
    </motion.div>
  );
}

export default GlassCard;
