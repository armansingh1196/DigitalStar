"use client";

import { MessageCircle, Phone, Ticket } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function StickyButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          className="fixed z-50 pointer-events-none inset-0 flex justify-between items-end p-5 sm:p-6"
        >
          {/* Bottom Left: Social */}
          <div className="flex flex-col gap-2.5 pointer-events-auto">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-xl bg-emerald-500/90 backdrop-blur flex items-center justify-center text-white shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:scale-110 transition-transform"
            >
              <MessageCircle size={20} />
            </a>
            <a
              href="tel:+919876543210"
              className="w-12 h-12 rounded-xl glass flex items-center justify-center text-[#E63946] hover:scale-110 transition-transform"
            >
              <Phone size={20} />
            </a>
          </div>

          {/* Bottom Right: Buy Ticket */}
          <div className="pointer-events-auto">
            <Link
              href="#tickets"
              className="bg-gradient-to-r from-[#E63946] to-[#FFB703] text-white px-5 py-3.5 rounded-full font-bold text-sm shadow-[0_0_30px_rgba(230,57,70,0.35)] hover:scale-105 transition-transform flex items-center gap-2"
            >
              <Ticket size={16} />
              <span>Buy Ticket</span>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
