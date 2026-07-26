"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Upload, QrCode, CreditCard, ArrowRight, ArrowLeft, Loader2, Download } from "lucide-react";
import { toPng } from "html-to-image";

export default function TicketSection() {
  const [step, setStep] = useState<"details" | "payment" | "qr" | "upload" | "success">("details");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [userName, setUserName] = useState("");
  const [downloading, setDownloading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const upiId = "example@upi";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const form = e.currentTarget;
      const formData = new FormData();

      const inputName = (form.elements.namedItem("fullName") as HTMLInputElement).value;
      setUserName(inputName);

      formData.append("name", inputName);
      formData.append("email", (form.elements.namedItem("email") as HTMLInputElement).value);
      formData.append("phone", (form.elements.namedItem("phone") as HTMLInputElement).value);
      formData.append("paymentMethod", "UPI");

      const fileInput = fileRef.current;
      if (fileInput?.files?.[0]) {
        formData.append("screenshot", fileInput.files[0]);
      }

      const res = await fetch("/api/ticket", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (result.success) {
        setStep("success");
      } else {
        setError(result.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadTicket = async () => {
    if (!ticketRef.current) return;
    try {
      setDownloading(true);
      // Generate image
      const dataUrl = await toPng(ticketRef.current, { cacheBust: true, pixelRatio: 2 });
      
      // Trigger download
      const link = document.createElement("a");
      link.download = `DigitalStar_Pass_${userName.replace(/\s+/g, '_') || 'Guest'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to download ticket", err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section id="tickets" className="min-h-[100dvh] flex items-center py-12 md:py-16 relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#E63946]/10 rounded-full blur-[160px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#FFB703]/8 rounded-full blur-[140px]" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-6 md:mb-8">
          <p className="text-[10px] md:text-xs font-semibold text-[#FFB703] uppercase tracking-widest mb-2 md:mb-3">Grab Your Pass</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Get Your <span className="text-gradient-gold">Ticket</span>
          </h2>
        </div>

        {/* Hidden Ticket Template for Download */}
        <div className="absolute -left-[9999px] top-0">
          <div 
            ref={ticketRef} 
            className="w-[400px] h-[700px] bg-[#08080F] relative overflow-hidden flex flex-col justify-between py-10 px-8"
          >
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#E63946]/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#FFB703]/20 rounded-full blur-[100px]" />
            
            {/* Header */}
            <div className="relative z-10 text-center">
              <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-[#E63946] to-[#FFB703] flex items-center justify-center mb-4">
                <span className="text-white font-black text-xl">DS</span>
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">DIGITAL STAR</h2>
              <p className="text-xl text-[#FFB703] mt-1 font-semibold" style={{ fontFamily: "var(--font-caveat)" }}>Session 2</p>
            </div>

            {/* Ticket Info */}
            <div className="relative z-10 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
              <p className="text-[#94A3B8] text-xs uppercase tracking-widest font-semibold mb-1">Admit One</p>
              <h3 className="text-2xl font-bold text-white mb-6 uppercase truncate">{userName || "Guest"}</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-[#94A3B8] text-sm">Date</span>
                  <span className="text-white font-medium text-sm">August 2026</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-[#94A3B8] text-sm">Venue</span>
                  <span className="text-white font-medium text-sm">Dhanbad, JH</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-[#94A3B8] text-sm">Ticket ID</span>
                  <span className="text-white font-mono text-sm tracking-widest">DS2-{Math.floor(Math.random() * 90000) + 10000}</span>
                </div>
              </div>
            </div>

            {/* QR Code and Footer */}
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="bg-white p-3 rounded-2xl mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(userName || "digitalstar")}`} 
                  alt="Entry QR"
                  className="w-24 h-24 object-contain"
                />
              </div>
              <p className="text-[#94A3B8] text-xs">Scan at the entry gate</p>
            </div>
          </div>
        </div>

        <div className="glass-strong rounded-3xl overflow-hidden glow-red">
          <div className="grid grid-cols-1 md:grid-cols-5">
            {/* Left — Ticket Info */}
            <div className="md:col-span-2 relative overflow-hidden p-4 md:p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-[#E63946] to-[#FFB703] opacity-90" />
              <div className="absolute top-4 right-4 w-12 h-12 md:w-20 md:h-20 rounded-full border border-white/10" />
              <div className="absolute bottom-4 md:bottom-8 left-4 w-8 h-8 md:w-12 md:h-12 rounded-full border border-white/10" />

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <p className="text-white/60 text-[8px] md:text-[10px] font-semibold uppercase tracking-widest mb-0.5 md:mb-1">Digital Star</p>
                  <h3 className="text-base md:text-xl font-extrabold text-white mb-0.5 md:mb-1 tracking-tight">Entry Pass</h3>
                  <p className="text-xl md:text-3xl font-black text-white mb-2 md:mb-6" style={{ fontFamily: "var(--font-caveat)" }}>₹199</p>

                  <ul className="space-y-1 md:space-y-3">
                    {["Full Event Access", "Creator Sessions", "Networking Zone", "Meet Like-minded People"].map((b, i) => (
                      <li key={i} className="flex items-center gap-1.5 md:gap-3 text-white/90 text-[11px] md:text-sm font-medium">
                        <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-white flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 md:mt-10 pt-3 md:pt-6 border-t border-white/20">
                  <p className="text-white/50 text-[8px] md:text-[10px] font-semibold uppercase tracking-widest">Admit One</p>
                </div>
              </div>
            </div>

            {/* Right — Interactive Flow */}
            <div className="md:col-span-3 p-5 md:p-8 min-h-[340px] md:min-h-[380px] flex items-center">
              <AnimatePresence mode="wait">
                {step === "details" && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="w-full text-center space-y-4 md:space-y-6"
                  >
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-[#E63946]/20 to-[#FFB703]/20 flex items-center justify-center mx-auto">
                      <span className="text-2xl md:text-3xl">🎟️</span>
                    </div>
                    <h4 className="text-xl md:text-2xl font-bold text-white tracking-tight">Ready to Join?</h4>
                    <p className="text-[#94A3B8] text-xs md:text-sm max-w-sm mx-auto">
                      Secure your spot at Dhanbad&apos;s biggest creator event. Limited seats available.
                    </p>
                    <button
                      onClick={() => setStep("payment")}
                      className="w-full bg-gradient-to-r from-[#E63946] to-[#FFB703] text-white py-4 rounded-xl font-bold text-sm hover:shadow-[0_0_25px_rgba(230,57,70,0.35)] transition-all flex items-center justify-center gap-2"
                    >
                      Buy Ticket Now <ArrowRight size={16} />
                    </button>
                  </motion.div>
                )}

                {step === "payment" && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="w-full space-y-4"
                  >
                    <h4 className="text-xl font-bold text-white tracking-tight">Choose Payment Method</h4>

                    <a
                      href={`upi://pay?pa=${upiId}&pn=DigitalStar&am=199&cu=INR`}
                      className="w-full glass hover:bg-white/[0.06] text-white py-4 px-5 rounded-xl flex items-center gap-4 transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(251,133,0,0.12)" }}>
                        <CreditCard className="text-[#FB8500] w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Pay via UPI App</div>
                        <div className="text-xs text-[#94A3B8]">GPay, PhonePe, Paytm (Mobile only)</div>
                      </div>
                    </a>

                    <button
                      onClick={() => setStep("qr")}
                      className="w-full glass hover:bg-white/[0.06] text-white py-4 px-5 rounded-xl flex items-center gap-4 transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(230,57,70,0.12)" }}>
                        <QrCode className="text-[#E63946] w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-sm">Show QR Code</div>
                        <div className="text-xs text-[#94A3B8]">Scan to pay</div>
                      </div>
                    </button>

                    <div className="pt-2">
                      <button
                        onClick={() => setStep("upload")}
                        className="w-full bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] text-white py-3.5 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2"
                      >
                        I have already paid <ArrowRight size={16} />
                      </button>
                    </div>

                    <button onClick={() => setStep("details")} className="flex items-center gap-1.5 text-[#94A3B8] hover:text-white text-xs mt-4 transition-colors">
                      <ArrowLeft size={14} /> Back
                    </button>
                  </motion.div>
                )}

                {step === "qr" && (
                  <motion.div
                    key="qr"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="w-full text-center space-y-5"
                  >
                    <h4 className="text-lg font-bold text-white tracking-tight">Scan & Pay ₹199</h4>
                    <p className="text-xs text-[#94A3B8] max-w-xs mx-auto">
                      Use any UPI app (GPay, PhonePe, Paytm) to scan and pay.
                    </p>
                    
                    <div className="bg-white p-3 rounded-2xl inline-block shadow-lg mx-auto">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(`upi://pay?pa=${upiId}&pn=DigitalStar&am=199&cu=INR`)}`} 
                        alt="UPI Payment QR Code"
                        className="w-40 h-40 object-contain"
                      />
                    </div>
                    
                    <button
                      onClick={() => setStep("upload")}
                      className="w-full bg-gradient-to-r from-[#E63946] to-[#FFB703] text-white py-3.5 rounded-xl font-bold text-sm hover:shadow-[0_0_25px_rgba(230,57,70,0.35)] transition-all flex items-center justify-center gap-2 mt-4"
                    >
                      I have paid <ArrowRight size={16} />
                    </button>

                    <button onClick={() => setStep("payment")} className="flex items-center justify-center gap-1.5 text-[#94A3B8] hover:text-white text-xs mt-4 transition-colors mx-auto">
                      <ArrowLeft size={14} /> Back to options
                    </button>
                  </motion.div>
                )}

                {step === "upload" && (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="w-full space-y-4"
                  >
                    <h4 className="text-lg font-bold text-white tracking-tight">Upload Payment Screenshot</h4>
                    <p className="text-xs text-[#94A3B8]">Complete payment, then upload screenshot with your details.</p>

                    {error && (
                      <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-400 text-sm">
                        {error}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-3">
                      <input
                        required
                        name="fullName"
                        type="text"
                        placeholder="Full Name"
                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors placeholder:text-[#94A3B8]/50"
                      />
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors placeholder:text-[#94A3B8]/50"
                      />
                      <input
                        required
                        name="phone"
                        type="tel"
                        placeholder="Phone Number"
                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors placeholder:text-[#94A3B8]/50"
                      />

                      <div
                        className="relative border-2 border-dashed border-white/[0.08] hover:border-[#E63946]/30 rounded-xl p-5 text-center cursor-pointer transition-colors bg-white/[0.02]"
                        onClick={() => fileRef.current?.click()}
                      >
                        <input
                          ref={fileRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            setFileName(f ? f.name : "");
                          }}
                        />
                        <Upload className="mx-auto text-[#94A3B8] mb-1.5 w-5 h-5" />
                        <span className="text-[#94A3B8] text-xs">
                          {fileName || "Tap to upload screenshot"}
                        </span>
                        {fileName && (
                          <p className="text-[#E63946] text-xs mt-1 font-medium">{fileName}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-gradient-to-r from-[#E63946] to-[#FFB703] text-white py-3.5 rounded-xl font-bold text-sm hover:shadow-[0_0_25px_rgba(230,57,70,0.35)] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {submitting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" /> Submitting...
                          </>
                        ) : (
                          "Submit Details"
                        )}
                      </button>
                    </form>

                    <button onClick={() => setStep("payment")} className="flex items-center gap-1.5 text-[#94A3B8] hover:text-white text-xs transition-colors">
                      <ArrowLeft size={14} /> Back
                    </button>
                  </motion.div>
                )}

                {step === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 className="text-2xl font-bold text-white tracking-tight">Details Submitted!</h4>
                    <p className="text-[#94A3B8] text-sm max-w-sm mx-auto">
                      Our team will verify the payment and send confirmation via WhatsApp/Email shortly.
                    </p>

                    <div className="pt-4 space-y-3 max-w-[240px] mx-auto">
                      <button
                        onClick={handleDownloadTicket}
                        disabled={downloading}
                        className="w-full bg-[#E63946] text-white py-3.5 rounded-xl font-bold text-sm hover:bg-[#FF6B6B] hover:shadow-[0_0_20px_rgba(230,57,70,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                      >
                        {downloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                        {downloading ? "Generating..." : "Download Pass"}
                      </button>

                      <button
                        onClick={() => { setStep("details"); setFileName(""); setError(""); setUserName(""); }}
                        className="w-full text-[#94A3B8] hover:text-white text-xs font-medium transition-colors py-2"
                      >
                        Book another ticket
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
