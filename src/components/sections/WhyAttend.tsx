"use client";

import { motion } from "framer-motion";
import { GraduationCap, Building2, Palette, Rocket, Crown, Heart } from "lucide-react";

const reasons = [
  { target: "Students", desc: "Learn content creation from the best.", icon: GraduationCap, accent: "#E63946" },
  { target: "Business Owners", desc: "Promote your business to thousands.", icon: Building2, accent: "#FFB703" },
  { target: "Creators", desc: "Meet and collaborate with peers.", icon: Palette, accent: "#FB8500" },
  { target: "Entrepreneurs", desc: "Build valuable connections.", icon: Rocket, accent: "#E63946" },
  { target: "Influencers", desc: "Grow your network & brand.", icon: Crown, accent: "#FFB703" },
  { target: "Everyone", desc: "Be inspired by extraordinary stories.", icon: Heart, accent: "#FB8500" },
];

export default function WhyAttendSection() {
  return (
    <section className="min-h-[100dvh] flex items-center py-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E63946]/6 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-[#FFB703]/5 rounded-full blur-[130px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center w-full">
        <p className="text-xs font-semibold text-[#E63946] uppercase tracking-widest mb-3">For Everyone</p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2 tracking-tight">Why Should You Join?</h2>
        <p className="text-xl text-[#94A3B8]/60 mb-8" style={{ fontFamily: "var(--font-caveat)" }}>There&apos;s something for everyone</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {reasons.map((item, idx) => (
            <motion.div key={item.target} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }} className="glass rounded-2xl p-4 md:p-5 hover:bg-white/[0.06] transition-all duration-300 text-left flex flex-col justify-center">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2 md:mb-3" style={{ background: `${item.accent}12` }}>
                <item.icon className="w-4 h-4" style={{ color: item.accent }} />
              </div>
              <h3 className="text-sm md:text-base font-bold text-white mb-0.5 tracking-tight">{item.target}</h3>
              <p className="text-[11px] md:text-xs text-[#94A3B8] leading-snug">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
