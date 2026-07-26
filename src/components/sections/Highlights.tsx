"use client";

import { motion } from "framer-motion";
import { Mic, MessageCircle, Users, Handshake, CameraIcon, Gift, Star, Music } from "lucide-react";

const highlights = [
  { label: "Live Creator Talk", icon: Mic, accent: "#E63946" },
  { label: "Q&A Session", icon: MessageCircle, accent: "#FFB703" },
  { label: "Networking", icon: Users, accent: "#FB8500" },
  { label: "Brand Collaborations", icon: Handshake, accent: "#E63946" },
  { label: "Photo Booth", icon: CameraIcon, accent: "#FFB703" },
  { label: "Exclusive Giveaways", icon: Gift, accent: "#FB8500" },
  { label: "Creator Meet-up", icon: Star, accent: "#E63946" },
  { label: "Live Performances", icon: Music, accent: "#FFB703" },
];

export default function HighlightsSection() {
  return (
    <section id="highlights" className="min-h-[100dvh] flex items-center py-12 md:py-16 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#FB8500]/6 rounded-full blur-[140px]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-[10px] md:text-xs font-semibold text-[#FB8500] uppercase tracking-widest mb-2 md:mb-3">What&apos;s Happening</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Event <span className="text-gradient-warm">Highlights</span></h2>
          <p className="text-lg md:text-xl text-[#94A3B8]/60 mt-1 md:mt-2" style={{ fontFamily: "var(--font-caveat)" }}>An experience you won&apos;t forget</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {highlights.map((item, idx) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }} className="glass rounded-2xl p-3 md:p-4 text-center hover:bg-white/[0.06] transition-all duration-300 group cursor-default flex flex-col justify-center">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl mx-auto mb-2 md:mb-3 flex items-center justify-center" style={{ background: `${item.accent}12` }}>
                <item.icon className="w-4 h-4 md:w-5 md:h-5" style={{ color: item.accent }} />
              </div>
              <h4 className="text-[11px] md:text-sm font-bold text-white">{item.label}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
