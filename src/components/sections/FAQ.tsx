"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What is the ticket price?", a: "The entry fee is ₹199, which gives you full access to all creator sessions and networking events." },
  { q: "Where is the event located?", a: "The event is happening in Dhanbad, Jharkhand. The exact venue details will be shared on your ticket confirmation." },
  { q: "Can I get a refund?", a: "Tickets are non-refundable. However, they can be transferred to someone else if you inform us at least 48 hours before the event." },
  { q: "Can businesses sponsor?", a: "Yes! We have Title, Gold, and Silver sponsorship packages. You can download our brochure or schedule a call from the Sponsors section." },
  { q: "Will I get to meet the creators?", a: "Yes, there is a dedicated Creator Meet-up and Photo Booth session where attendees can interact with featured guests." },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="min-h-[100dvh] flex items-center py-12 md:py-16 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#E63946]/6 rounded-full blur-[140px]" />

      <div className="max-w-3xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-[10px] md:text-xs font-semibold text-[#E63946] uppercase tracking-widest mb-2 md:mb-3">Got Questions?</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked <span className="text-gradient-red">Questions</span>
          </h2>
          <p className="text-lg md:text-xl text-[#94A3B8]/60 mt-1 md:mt-2" style={{ fontFamily: "var(--font-caveat)" }}>
            We&apos;ve got answers
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass rounded-2xl overflow-hidden transition-all duration-300 hover:bg-white/[0.06]">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-4 md:px-5 py-3.5 md:py-4 text-left flex justify-between items-center transition-colors"
              >
                <span className="text-[13px] md:text-base font-semibold text-white pr-4">{faq.q}</span>
                <ChevronDown
                  className={`text-[#E63946] transition-transform duration-300 flex-shrink-0 w-4 h-4 md:w-4 md:h-4 ${openIdx === idx ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="px-4 md:px-5 pb-3.5 md:pb-4 text-[#94A3B8] text-[13px] md:text-sm leading-relaxed border-t border-white/[0.06] pt-3 text-justify">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
