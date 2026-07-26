"use client";

import { motion } from "framer-motion";
import { Mic2, Users, Camera, Briefcase } from "lucide-react";

const cards = [
  { title: "Live Sessions", icon: Mic2, desc: "Learn directly from top creators sharing their journey and secrets to success.", accent: "#E63946" },
  { title: "Networking", icon: Users, desc: "Connect with thousands of like-minded individuals, creators, and entrepreneurs.", accent: "#FFB703" },
  { title: "Meet Creators", icon: Camera, desc: "Get a chance to meet your favorite digital stars and click memorable photos.", accent: "#FB8500" },
  { title: "Business Opportunities", icon: Briefcase, desc: "Discover brand collaborations, sponsorships, and growth strategies.", accent: "#E63946" },
];

export default function AboutSection() {
  return (
    <section id="about" className="min-h-[100dvh] flex items-center py-12 md:py-16 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#E63946]/6 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12">
          <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-[10px] md:text-xs font-semibold text-[#E63946] uppercase tracking-widest mb-2 md:mb-3">
            About the Event
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-2 tracking-tight">
            What is <span className="text-gradient-gold">Digital Star Session 2</span>?
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-xl md:text-2xl mt-1 text-[#FF6B6B]/50" style={{ fontFamily: "var(--font-caveat)" }}>
            Where creators, brands & dreamers collide
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="text-[#94A3B8] space-y-2 md:space-y-3 text-[13px] md:text-sm leading-relaxed mt-5 md:mt-6 text-justify md:text-center">
            <p>Digital Star Session 2 is Dhanbad&apos;s premier event celebrating the booming creator economy. We bring together the brightest minds in digital creation, marketing, and entrepreneurship under one roof.</p>
            <p>Whether you&apos;re an aspiring influencer looking for guidance, a business owner seeking brand visibility, or simply a fan wanting to meet your idols — this event is designed for you.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {cards.map((card, idx) => (
            <motion.div key={card.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }} className="glass rounded-2xl p-3 md:p-5 hover:bg-white/[0.06] transition-all duration-300 group cursor-default flex flex-col items-center md:items-start text-center md:text-left">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center flex-shrink-0 mb-2 md:mb-4" style={{ background: `${card.accent}15` }}>
                <card.icon className="w-4 h-4 md:w-5 md:h-5" style={{ color: card.accent }} />
              </div>
              <div className="flex-1">
                <h3 className="text-[11px] sm:text-[13px] md:text-base font-bold text-white md:mb-1.5 tracking-tight">{card.title}</h3>
                <p className="hidden md:block text-[11px] md:text-xs text-[#94A3B8] leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
