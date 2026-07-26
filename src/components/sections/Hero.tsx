"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { MapPin, CalendarDays, Sparkles } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { useEffect, useState } from "react";

function CountdownTimer() {
  const target = new Date("2026-08-15T10:00:00+05:30").getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.mins },
    { label: "Secs", value: timeLeft.secs },
  ];

  return (
    <div className="flex gap-3">
      {units.map((u) => (
        <div key={u.label} className="glass rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-center min-w-[60px] md:min-w-[68px]">
          <div className="text-xl md:text-2xl font-bold text-white tabular-nums">{String(u.value).padStart(2, "0")}</div>
          <div className="text-[10px] uppercase tracking-widest text-[#94A3B8] font-medium mt-0.5">{u.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-24 md:pt-28 pb-8 md:pb-10 overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#08080F]" />
        <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-[#E63946]/12 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#FFB703]/8 rounded-full blur-[130px]" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#FB8500]/6 rounded-full blur-[120px]" />
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 glass-accent rounded-full px-4 py-1.5"
            >
              <Sparkles size={14} className="text-[#E63946]" />
              <span className="text-xs font-semibold text-[#FF6B6B] uppercase tracking-widest">
                Dhanbad&apos;s Biggest Creator Event
              </span>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-1">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight">
                DIGITAL
                <br />
                STAR
              </h1>
              <p className="text-2xl md:text-3xl lg:text-4xl text-gradient-warm mt-1" style={{ fontFamily: "var(--font-caveat)" }}>
                Session 2
              </p>
            </div>

            {/* Description */}
            <p className="text-sm md:text-base text-[#94A3B8] max-w-md leading-relaxed font-light text-justify md:text-left mx-auto lg:mx-0">
              Meet India&apos;s top digital creators, network with entrepreneurs, learn from industry experts, and experience an unforgettable evening.
            </p>

            {/* Info Pills */}
            <div className="flex flex-wrap gap-2.5 md:gap-3">
              <div className="glass rounded-full px-4 md:px-5 py-2 md:py-2.5 flex items-center gap-2 md:gap-2.5 text-xs md:text-sm">
                <MapPin size={16} className="text-[#FB8500] w-4 h-4" />
                <span className="text-white font-medium">Dhanbad, Jharkhand</span>
              </div>
              <div className="glass rounded-full px-4 md:px-5 py-2 md:py-2.5 flex items-center gap-2 md:gap-2.5 text-xs md:text-sm">
                <CalendarDays size={16} className="text-[#E63946] w-4 h-4" />
                <span className="text-white font-medium">August 2026</span>
              </div>
            </div>

            {/* Countdown */}
            <CountdownTimer />

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 md:pt-2">
              <Link
                href="#tickets"
                className="relative group bg-gradient-to-r from-[#E63946] to-[#FFB703] text-white px-5 md:px-6 py-3 md:py-3.5 rounded-full font-bold text-sm hover:shadow-[0_0_35px_rgba(230,57,70,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] text-center"
              >
                <span className="relative z-10">Buy Ticket — ₹199</span>
              </Link>
              <Link
                href="#sponsors"
                className="glass hover:bg-white/[0.08] text-white px-5 md:px-6 py-3 md:py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] text-center"
              >
                Become a Sponsor
              </Link>
            </div>
          </motion.div>

          {/* Right Content — Poster */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center items-center"
          >
            {/* Main Card */}
            <a 
              href="https://www.instagram.com/aaryankelvin/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative w-full max-w-[320px] lg:max-w-[360px] aspect-[4/5] rounded-3xl overflow-hidden glass-strong glow-red group block cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#120810] via-[#0d0510] to-[#08080F]" />
              <Image 
                src="/images/Aaryan-kelvin-Stylish-Image.webp" 
                alt="Aaryan Kelvin" 
                fill 
                priority
                className="object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105 z-0" 
                sizes="(max-width: 768px) 100vw, 360px"
              />
              {/* Decorative rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-[#E63946]/10 animate-[spin_20s_linear_infinite]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#FFB703]/10 animate-[spin_15s_linear_infinite_reverse]" />
              {/* Content Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080F] via-transparent to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-4 md:p-6">
                <div className="glass rounded-2xl p-4 md:p-5 text-center space-y-1.5 md:space-y-2">
                  <div className="w-10 h-10 md:w-12 md:h-12 mx-auto rounded-xl bg-gradient-to-br from-[#E63946] to-[#FFB703] flex items-center justify-center mb-1">
                    <span className="text-white font-black text-sm md:text-base">AK</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-extrabold text-white tracking-tight">AARYAN KELVIN</h3>
                  <p className="text-xs text-[#94A3B8] font-medium">Headlining Creator</p>
                  
                  <div className="mt-2 flex justify-center">
                    <span className="flex items-center gap-1.5 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg group-hover:scale-105 transition-transform">
                      <InstagramIcon className="w-3.5 h-3.5" /> Instagram
                    </span>
                  </div>
                </div>
              </div>
            </a>

            {/* Floating Stat */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-4 -right-2 md:-right-6 bg-[#08080F]/90 backdrop-blur-2xl border border-[#FFB703]/20 glow-gold rounded-xl px-4 py-3 text-center shadow-xl"
            >
              <div className="text-xl font-black text-gradient-gold">23.3M+</div>
              <div className="text-[9px] text-[#94A3B8] uppercase tracking-widest font-semibold mt-0.5">Followers</div>
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-2 -left-2 md:-left-6 bg-[#08080F]/90 backdrop-blur-2xl border border-[#E63946]/20 glow-red rounded-xl px-4 py-3 text-center shadow-xl"
            >
              <div className="text-xl font-black text-gradient-red">₹199</div>
              <div className="text-[9px] text-[#94A3B8] uppercase tracking-widest font-semibold mt-0.5">Entry Fee</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
