"use client";

import { motion } from "framer-motion";
import { MonitorPlay, Mic, Share2, Target, Presentation, Handshake, Video, Image as ImageIcon, Check, Loader2 } from "lucide-react";
import { useState } from "react";

const packages = [
  {
    name: "Silver",
    price: "₹1,00,000",
    accent: "#94A3B8",
    glow: "rgba(148,163,184,0.1)",
    features: ["Event Banner", "Social Media Mentions", "2 VIP Passes", "Logo on Website"],
  },
  {
    name: "Gold",
    price: "₹2,50,000",
    accent: "#FFB703",
    glow: "rgba(255,183,3,0.15)",
    popular: true,
    features: ["Secondary Stage Logo", "Anchor Mentions", "5 VIP Passes", "Dedicated Booth Space", "All Silver Benefits"],
  },
  {
    name: "Title",
    price: "₹5,00,000",
    accent: "#E63946",
    glow: "rgba(230,57,70,0.15)",
    features: ["Premium Branding", "Main Stage Logo", "LED Display", "10 VIP Passes", "Exclusive Stage Time", "All Gold Benefits"],
  },
];

const benefits = [
  { icon: MonitorPlay, title: "LED Screen Branding", accent: "#E63946" },
  { icon: Mic, title: "Anchor Mentions", accent: "#FFB703" },
  { icon: Share2, title: "Social Media Marketing", accent: "#FB8500" },
  { icon: Target, title: "Brand Visibility", accent: "#E63946" },
  { icon: Presentation, title: "Event Banner", accent: "#FFB703" },
  { icon: Handshake, title: "Business Networking", accent: "#FB8500" },
  { icon: Video, title: "Event Coverage", accent: "#E63946" },
  { icon: ImageIcon, title: "Media Exposure", accent: "#FFB703" },
];

export default function SponsorshipSection() {
  const [formOpen, setFormOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSponsorSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");

    try {
      const form = e.currentTarget;
      const res = await fetch("/api/sponsor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: (form.elements.namedItem("companyName") as HTMLInputElement).value,
          contactPerson: (form.elements.namedItem("contactPerson") as HTMLInputElement).value,
          email: (form.elements.namedItem("email") as HTMLInputElement).value,
          phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
          package: selectedPkg || "Not selected",
        }),
      });

      const result = await res.json();

      if (result.success) {
        setFormSuccess(true);
      } else {
        setFormError(result.error || "Something went wrong.");
      }
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="sponsors" className="min-h-[100dvh] flex items-center py-12 md:py-16 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#FFB703]/6 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#E63946]/8 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <p className="text-[10px] md:text-xs font-semibold text-[#FFB703] uppercase tracking-widest mb-2 md:mb-3">For Businesses</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-1.5 md:mb-2 tracking-tight">
            Become a <span className="text-gradient-gold">Sponsor</span>
          </h2>
          <p className="text-lg md:text-xl text-[#94A3B8]/60 mb-4 md:mb-6" style={{ fontFamily: "var(--font-caveat)" }}>
            Put your brand in the spotlight
          </p>
          <p className="text-[#94A3B8] text-[13px] md:text-sm max-w-xl mx-auto mb-5 md:mb-6 text-justify md:text-center">
            Promote your business in front of thousands of attendees and millions through social media visibility.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="glass hover:bg-white/[0.06] text-white px-7 py-3 rounded-full font-semibold text-sm transition-all">
              Download Brochure
            </button>
            <button
              onClick={() => { setFormOpen(true); setSelectedPkg(""); }}
              className="bg-gradient-to-r from-[#FFB703] to-[#FB8500] text-white px-7 py-3 rounded-full font-bold text-sm hover:shadow-[0_0_25px_rgba(255,183,3,0.35)] transition-all"
            >
              Schedule Call
            </button>
          </div>
        </div>

        {/* Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass rounded-3xl p-5 md:p-6 flex flex-col relative transition-all duration-300 hover:bg-white/[0.06] ${pkg.popular ? "ring-1 ring-[#FFB703]/30" : ""}`}
              style={{ boxShadow: pkg.popular ? `0 0 40px ${pkg.glow}` : "none" }}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#FFB703] to-[#FB8500] text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-full">
                  Most Popular
                </div>
              )}
              <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: pkg.accent }}>
                {pkg.name} Sponsor
              </p>
              <div className="text-xl md:text-2xl font-black text-white mb-3 md:mb-4 tracking-tight">{pkg.price}</div>
              <ul className="space-y-1.5 md:space-y-2 mb-5 md:mb-6 flex-grow">
                {pkg.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[#94A3B8] text-[13px] md:text-sm">
                    <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: pkg.accent }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => { setFormOpen(true); setSelectedPkg(pkg.name + " Sponsor"); }}
                className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${
                  pkg.popular
                    ? "bg-gradient-to-r from-[#FFB703] to-[#FB8500] text-white hover:shadow-[0_0_25px_rgba(255,183,3,0.35)]"
                    : "glass hover:bg-white/[0.06] text-white"
                }`}
              >
                Select Package
              </button>
            </motion.div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="text-center mb-6 md:mb-8">
          <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">
            Sponsorship <span className="text-gradient-red">Benefits</span>
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {benefits.map((b, idx) => (
            <div key={idx} className="glass rounded-2xl p-3 md:p-5 text-center flex flex-col items-center hover:bg-white/[0.06] transition-colors">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center mb-2 md:mb-3" style={{ background: `${b.accent}12` }}>
                <b.icon className="w-4 h-4 md:w-5 md:h-5" style={{ color: b.accent }} />
              </div>
              <h4 className="text-[11px] md:text-xs font-semibold text-white">{b.title}</h4>
            </div>
          ))}
        </div>

        {formOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-strong rounded-3xl p-8 max-w-lg w-full relative glow-red"
            >
              <button onClick={() => { setFormOpen(false); setFormSuccess(false); setFormError(""); }} className="absolute top-5 right-5 text-[#94A3B8] hover:text-white text-lg transition-colors">✕</button>

              {formSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Enquiry Submitted!</h3>
                  <p className="text-[#94A3B8] text-sm">Our team will contact you within 24 hours to discuss partnership details.</p>
                  <button onClick={() => { setFormOpen(false); setFormSuccess(false); }} className="text-[#E63946] text-sm font-medium hover:underline mt-2">
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-white mb-1 tracking-tight">Sponsorship Enquiry</h3>
                  <p className="text-xs text-[#94A3B8] mb-6">We&apos;ll get back to you within 24 hours.</p>

                  {formError && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-400 text-sm mb-4">
                      {formError}
                    </div>
                  )}

                  <form onSubmit={handleSponsorSubmit} className="space-y-3">
                    <input required name="companyName" type="text" placeholder="Company Name" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors placeholder:text-[#94A3B8]/50" />
                    <input required name="contactPerson" type="text" placeholder="Contact Person" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors placeholder:text-[#94A3B8]/50" />
                    <input required name="email" type="email" placeholder="Email Address" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors placeholder:text-[#94A3B8]/50" />
                    <input required name="phone" type="tel" placeholder="Phone Number" className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors placeholder:text-[#94A3B8]/50" />
                    <select
                      value={selectedPkg}
                      onChange={(e) => setSelectedPkg(e.target.value)}
                      className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors appearance-none"
                    >
                      <option value="" disabled>Select Package (Optional)</option>
                      <option value="Title Sponsor">Title Sponsor (₹5L)</option>
                      <option value="Gold Sponsor">Gold Sponsor (₹2.5L)</option>
                      <option value="Silver Sponsor">Silver Sponsor (₹1L)</option>
                    </select>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-gradient-to-r from-[#E63946] to-[#FFB703] text-white py-3.5 rounded-xl font-bold text-sm hover:shadow-[0_0_25px_rgba(230,57,70,0.35)] transition-all mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <><Loader2 size={16} className="animate-spin" /> Submitting...</>
                      ) : (
                        "Submit Enquiry"
                      )}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
