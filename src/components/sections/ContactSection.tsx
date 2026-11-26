"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { contactSchema, ContactFormData } from "@/lib/validations";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

export function ContactSection() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [responseMessage, setResponseMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("idle");
    setResponseMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSubmitStatus("success");
        setResponseMessage(
          result.message || "Pesan Anda telah berhasil dikirimkan."
        );
        reset();
      } else {
        setSubmitStatus("error");
        setResponseMessage(
          result.error || "Gagal mengirimkan pesan. Silakan coba kembali."
        );
      }
    } catch {
      setSubmitStatus("error");
      setResponseMessage("Terjadi gangguan jaringan. Coba beberapa saat lagi.");
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0A0A0C] text-[#F4F4F2] py-28 px-6 md:px-12 overflow-hidden border-t border-white/10"
    >
      {/* Ambient background light glow behind right card */}
      <div className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#E11D2A] opacity-10 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 left-10 w-72 h-72 bg-white opacity-5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Direct Inquiries & Showroom Details */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F4F4F2] leading-[1.08]">
              Private Consultation & Acquisition
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#9B9BA1] font-body leading-relaxed max-w-lg">
              Jadwalkan inspeksi privat, konsultasi tukar tambah, atau pemesanan
              unit langka langsung dengan automotive concierge kami.
            </p>
          </div>

          {/* Direct WhatsApp Call to Action Card */}
          <a
            href="https://wa.me/6281234567890?text=Halo%20Aura%20Showroom,%20saya%20ingin%20berkonsultasi%20mengenai%20unit%20kendaraan."
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="liquid-glass-dark rounded-2xl p-5 border border-white/15 group-hover:border-[#25D366]/60 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366]">
                    <MessageCircle size={22} />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-[#9B9BA1]">
                      Fast Response • Direct WhatsApp
                    </span>
                    <span className="font-display font-semibold text-base text-white group-hover:text-[#25D366] transition-colors">
                      +62 812-3456-7890
                    </span>
                  </div>
                </div>
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#25D366] group-hover:text-black transition-all">
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </div>
          </a>

          {/* Showroom Contact Information */}
          <div className="space-y-5 pt-4 border-t border-white/10">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg liquid-glass-pill flex items-center justify-center text-[#E11D2A] shrink-0">
                <Mail size={16} />
              </div>
              <div>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#9B9BA1]">
                  Email Showroom
                </span>
                <a
                  href="mailto:concierge@aurashowroom.com"
                  className="text-sm font-medium text-[#F4F4F2] hover:text-[#E11D2A] transition-colors"
                >
                  concierge@aurashowroom.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg liquid-glass-pill flex items-center justify-center text-[#E11D2A] shrink-0">
                <MapPin size={16} />
              </div>
              <div>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#9B9BA1]">
                  Sanctuary Showroom Location
                </span>
                <p className="text-sm text-[#F4F4F2]/90 leading-snug">
                  Kawasan Otomotif Terpadu, Blok GT-09, Jakarta Selatan,
                  Indonesia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg liquid-glass-pill flex items-center justify-center text-[#9B9BA1] shrink-0">
                <Clock size={16} aria-hidden="true" />
              </div>
              <div>
                <span className="block text-[11px] font-mono uppercase tracking-wider text-[#9B9BA1]">
                  Viewing Hours
                </span>
                <p className="text-xs font-mono text-[#F4F4F2]/80">
                  Senin sampai Sabtu: 09:00 - 19:00 WIB (Private Appointment)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="lg:col-span-7">
          <GlassCard
            variant="dark"
            hoverEffect={false}
            className="p-8 sm:p-10 border border-white/15 shadow-[0_16px_50px_rgba(0,0,0,0.45)]"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                Kirim Pertanyaan
              </h3>
              <p className="text-xs sm:text-sm text-[#9B9BA1] font-body mt-2 leading-relaxed">
                Isi formulir di bawah ini untuk permintaan spesifikasi lengkap,
                katalog PDF, atau jadwal konsultasi privat.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Field: Nama */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-[#F4F4F2] mb-2"
                >
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Contoh: Adrian Wijaya"
                  {...register("name")}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-[#F4F4F2] placeholder-[#7E7E85] focus:outline-none focus:border-[#E11D2A] focus:ring-1 focus:ring-[#E11D2A] transition-all"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#E11D2A] font-mono">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Field: Nomor Telepon */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-mono uppercase tracking-wider text-[#F4F4F2] mb-2"
                >
                  Nomor Telepon / WhatsApp
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="Contoh: 081234567890"
                  {...register("phone")}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-[#F4F4F2] placeholder-[#7E7E85] focus:outline-none focus:border-[#E11D2A] focus:ring-1 focus:ring-[#E11D2A] transition-all"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-[#E11D2A] font-mono">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Field: Isi Pertanyaan */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#F4F4F2] mb-2"
                >
                  Isi Pertanyaan / Unit yang Diminati
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Sebutkan unit kendaraan atau topik yang ingin Anda tanyakan..."
                  {...register("message")}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-[#F4F4F2] placeholder-[#7E7E85] focus:outline-none focus:border-[#E11D2A] focus:ring-1 focus:ring-[#E11D2A] transition-all resize-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#E11D2A] font-mono">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Status Alert feedback */}
              <AnimatePresence>
                {submitStatus === "success" && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-xs sm:text-sm"
                  >
                    <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
                    <span>{responseMessage}</span>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-400 text-xs sm:text-sm"
                  >
                    <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
                    <span>{responseMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <GlassButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full py-3.5"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    <span>Memproses Pengiriman...</span>
                  </>
                ) : (
                  <>
                    <span>Kirim Pertanyaan</span>
                    <Send size={16} aria-hidden="true" />
                  </>
                )}
              </GlassButton>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
