"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { InstagramIcon } from "@/components/ui/SocialIcons";

export default function GuestSection() {
  return (
    <section className="min-h-[100dvh] flex items-center py-12 md:py-16 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#FFB703]/6 rounded-full blur-[160px]" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#E63946]/8 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-full lg:w-1/2">
            <a 
              href="https://www.instagram.com/aaryankelvin/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative aspect-[3/4] w-full max-w-[320px] lg:max-w-sm mx-auto rounded-3xl overflow-hidden glass-strong glow-red group block cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#08080F] via-[#120810] to-[#08080F]" />
              <Image 
                src="/images/Aryan-Kelvin-768x1024.webp" 
                alt="Aaryan Kelvin" 
                fill 
                className="object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105 z-0" 
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-[#E63946]/10 z-10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-[#FFB703]/10 z-10" />
              {/* Content Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080F]/80 via-transparent to-transparent z-10" />
              
              <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-20">
                <span className="flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] text-white px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[11px] md:text-xs font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(253,29,29,0.4)] group-hover:scale-105 transition-transform">
                  <InstagramIcon className="w-3.5 h-3.5 md:w-4 md:h-4" /> Follow
                </span>
              </div>
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-full lg:w-1/2 space-y-4 md:space-y-6 text-center lg:text-left">
            <div>
              <p className="text-[10px] md:text-xs font-semibold text-[#E63946] uppercase tracking-widest mb-1.5 md:mb-2">Featuring</p>
              <h3 className="text-3xl md:text-6xl font-black text-white tracking-tight leading-[0.95]">AARYAN<br />KELVIN</h3>
              <p className="text-lg md:text-xl text-[#FFB703]/50 mt-1 md:mt-2" style={{ fontFamily: "var(--font-caveat)" }}>India&apos;s leading digital creator</p>
            </div>

            <div className="glass-accent rounded-2xl p-4 md:p-5">
              <p className="text-[13px] md:text-base text-[#FF6B6B] leading-relaxed italic font-light text-justify md:text-left">
                &ldquo;One of India&apos;s leading digital creators inspiring millions through engaging content and entrepreneurship.&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              {[
                { label: "Followers", value: "23.3M+" },
                { label: "Reels", value: "850+" },
                { label: "Reach", value: "1B+" },
                { label: "Engagement", value: "12%" },
              ].map((stat, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + idx * 0.08 }} className="glass rounded-2xl p-3 md:p-5 text-center hover:bg-white/[0.06] transition-colors flex flex-col justify-center min-h-[70px]">
                  <div className="text-lg md:text-2xl font-black text-gradient-warm mb-0.5">{stat.value}</div>
                  <div className="text-[9px] md:text-[10px] text-[#94A3B8] uppercase tracking-widest font-semibold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
