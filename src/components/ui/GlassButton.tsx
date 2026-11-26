"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export type GlassButtonVariant = "primary" | "glass-dark" | "glass-light";

export interface GlassButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: GlassButtonVariant;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function GlassButton({
  children,
  variant = "primary",
  size = "md",
  className,
  disabled,
  ...props
}: GlassButtonProps) {
  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variantStyles: Record<GlassButtonVariant, string> = {
    primary:
      "bg-[#E11D2A] text-white shadow-[0_8px_24px_rgba(225,29,42,0.35)] border border-white/30 hover:bg-[#c91824] hover:shadow-[0_12px_32px_rgba(225,29,42,0.5)]",
    "glass-dark":
      "liquid-glass-pill text-[#F4F4F2] hover:border-white/40 hover:bg-white/10",
    "glass-light":
      "bg-white/70 text-[#111113] border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md saturate-180 hover:bg-white/90",
  };

  return (
    <motion.button
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
      disabled={disabled}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight overflow-hidden transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {/* Specular inset highlight */}
      <span className="pointer-events-none absolute inset-0 rounded-full border border-white/20" />

      {/* Liquid glass shimmer sweep on hover */}
      <span className="pointer-events-none absolute -inset-full top-0 block -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-full group-hover:opacity-100" />

      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

export default GlassButton;
