"use client";

import Link from "next/link";
import { InstagramIcon, FacebookIcon, TwitterIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

export default function Footer() {
  const socialIcons = [InstagramIcon, FacebookIcon, TwitterIcon, LinkedinIcon];

  return (
    <footer className="relative pt-10 md:pt-16 pb-6 md:pb-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-3 md:mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFB703] to-[#FB8500] flex items-center justify-center text-[#050510] font-black text-xs">
                DS
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                DIGITAL <span className="text-gradient-gold">STAR</span>
              </span>
            </div>
            <p className="text-[#94A3B8] text-xs md:text-sm max-w-sm mb-4 md:mb-6 leading-relaxed">
              Dhanbad&apos;s biggest creator event. Connecting digital creators, brands, and audiences under one roof.
            </p>
            <div className="flex gap-2">
              {socialIcons.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 md:w-9 md:h-9 glass rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-[#E63946] hover:bg-white/[0.06] transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-3 md:mb-5">Quick Links</h4>
            <ul className="space-y-2 md:space-y-2.5">
              {["About", "Highlights", "Sponsors", "Gallery", "FAQ"].map((link) => (
                <li key={link}>
                  <Link
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-[#94A3B8] hover:text-[#FFB703] transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-3 md:mb-5">Legal</h4>
            <ul className="space-y-2 md:space-y-2.5">
              {["Terms & Conditions", "Privacy Policy", "Refund Policy", "Contact Us"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-[#94A3B8] hover:text-[#E63946] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-white/[0.06] flex flex-col md:flex-row md:justify-between items-center text-[#94A3B8] text-[10px] md:text-xs">
          <p>© 2026 Digital Star Session 2. All rights reserved.</p>
          <p className="mt-1.5 md:mt-0" style={{ fontFamily: "var(--font-caveat)" }}>
            <span className="text-sm md:text-base text-[#FFB703]/60">Crafted with ✦ in Dhanbad</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
