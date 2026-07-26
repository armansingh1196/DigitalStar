"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { name: "About", href: "#about" },
    { name: "Highlights", href: "#highlights" },
    { name: "Sponsors", href: "#sponsors" },
    { name: "Gallery", href: "#gallery" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-[#08080F]/95 backdrop-blur-2xl border-b border-white/[0.05] shadow-lg shadow-black/40" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#E63946] to-[#FFB703] flex items-center justify-center text-white font-black text-sm group-hover:shadow-[0_0_20px_rgba(230,57,70,0.4)] transition-shadow">
              DS
            </div>
            <span className="text-lg font-bold text-white tracking-tight hidden sm:block">
              DIGITAL <span className="text-gradient-gold">STAR</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-[#94A3B8] hover:text-white text-sm font-medium tracking-wide transition-colors rounded-lg hover:bg-white/[0.04]"
              >
                {link.name}
              </Link>
            ))}
            <div className="w-px h-6 bg-white/10 mx-2" />
            <Link
              href="#tickets"
              className="ml-2 bg-gradient-to-r from-[#E63946] to-[#FFB703] text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:shadow-[0_0_25px_rgba(230,57,70,0.35)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Buy Ticket
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 rounded-lg glass flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#08080F] border-b border-white/[0.05] shadow-2xl overflow-hidden"
          >
            <div className="px-6 pt-2 pb-8 space-y-1">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-[#94A3B8] hover:text-white hover:bg-white/[0.04] rounded-lg text-base font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#tickets"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-gradient-to-r from-[#E63946] to-[#FFB703] text-white px-6 py-3.5 rounded-full font-semibold mt-4"
              >
                Buy Ticket
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
