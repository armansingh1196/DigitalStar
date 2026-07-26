"use client";

import { motion } from "framer-motion";

export default function GallerySection() {
  return (
    <section id="gallery" className="min-h-[100dvh] flex items-center py-12 md:py-16 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#FB8500]/6 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-[10px] md:text-xs font-semibold text-[#FB8500] uppercase tracking-widest mb-2 md:mb-3">Memories</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Previous <span className="text-gradient-warm">Events</span>
          </h2>
          <p className="text-lg md:text-xl text-[#94A3B8]/60 mt-1 md:mt-2" style={{ fontFamily: "var(--font-caveat)" }}>
            A glimpse into the magic
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
          {Array(6)
            .fill(null)
            .map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`glass rounded-2xl overflow-hidden group cursor-pointer hover:ring-1 hover:ring-[#E63946]/30 transition-all ${
                  idx === 0 || idx === 5 ? "md:row-span-2 aspect-[3/4]" : "aspect-video"
                }`}
              >
                <div className="w-full h-full bg-gradient-to-br from-[#0a0520] to-[#050510] relative">
                  {/* Decorative */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-[#94A3B8]/10 text-xs font-semibold uppercase tracking-widest">Photo {idx + 1}</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
