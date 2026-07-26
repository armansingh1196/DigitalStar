"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";

export default function ContactSection() {
  return (
    <section id="contact" className="min-h-[100dvh] flex items-center py-16 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FFB703]/6 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-[#FFB703] uppercase tracking-widest mb-3">Reach Out</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Get in <span className="text-gradient-gold">Touch</span>
          </h2>
          <p className="text-xl text-[#94A3B8]/60 mt-2" style={{ fontFamily: "var(--font-caveat)" }}>
            We&apos;d love to hear from you
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Cards */}
          <div className="space-y-4">
            {[
              { icon: Phone, label: "Call / WhatsApp", value: "+91 98765 43210", accent: "#E63946" },
              { icon: Mail, label: "Email", value: "hello@digitalstar.com", accent: "#FFB703" },
              { icon: InstagramIcon, label: "Instagram", value: "@digitalstar.dhn", accent: "#FB8500" },
            ].map((item, idx) => (
              <div key={idx} className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/[0.06] transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.accent}12` }}>
                  <item.icon className="w-5 h-5" style={{ color: item.accent }} />
                </div>
                <div>
                  <div className="text-[10px] text-[#94A3B8] uppercase tracking-widest font-semibold mb-0.5">{item.label}</div>
                  <div className="text-base font-bold text-white">{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Google Maps Embed — Clickable Wrapper */}
          <a
            href="https://maps.google.com/?q=Dhanbad,Jharkhand"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-3xl overflow-hidden relative min-h-[300px] group block cursor-pointer"
          >
            {/* Fallback Overlay (Shown briefly while loading or if iframe fails) */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0520] to-[#050510] -z-10" />
            
            {/* iframe has pointer-events-none so the whole wrapper acts as a link */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116834.02055627255!2d86.3533661!3d23.7806541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f6a7455d3e028b%3A0xc3b83d1cde2f2165!2sDhanbad%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            />

            {/* Overlay badge for "Venue to be announced" */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none">
              <div className="glass-strong rounded-full px-5 py-2 inline-block whitespace-nowrap shadow-xl">
                <span className="text-sm font-medium text-white flex items-center gap-2">
                  <MapPin size={16} className="text-[#FB8500]" />
                  Exact venue to be announced
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
