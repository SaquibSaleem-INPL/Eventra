"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ClipboardEdit, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/site-data";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function LeftFormPopup() {
  const { activeDrawer, closePopup, openSoftwarePopup } = useDemoModal();
  const isOpen = activeDrawer === "form";

  const [submitted, setSubmitted] = useState(false);
  const [contactName, setContactName] = useState("");
  const [venueName, setVenueName] = useState("");
  const [phone, setPhone] = useState("");
  const [hallsCount, setHallsCount] = useState("2-4 Halls");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closePopup]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactName.trim() || !venueName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closePopup}
          className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6 bg-royal/70 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Eventra Quick Inquiry Form"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[95vw] max-w-xl rounded-3xl bg-surface text-ink border border-cool-border shadow-[0_32px_90px_-15px_rgba(8,19,71,0.65)] overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 bg-royal text-white border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm">
                  <ClipboardEdit className="w-4.5 h-4.5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-bright">
                    {SITE_CONFIG.name} • Quick Inquiry
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white">
                    Get Started With Eventra
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={closePopup}
                aria-label="Close form popup"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </motion.button>
            </div>

            {/* Form Body */}
            <div className="p-6 sm:p-7 max-h-[75vh] overflow-y-auto">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-extrabold text-ink">
                    Request Confirmed!
                  </h3>
                  <p className="text-sm text-slate-body">
                    Thank you,{" "}
                    <span className="font-semibold text-ink">
                      {contactName}
                    </span>
                    . We will call{" "}
                    <span className="font-semibold text-ink">{venueName}</span>{" "}
                    ({hallsCount}) at{" "}
                    <span className="font-mono font-semibold text-ink">
                      {phone}
                    </span>
                    .
                  </p>
                  <AnimatedButton
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSubmitted(false);
                      setContactName("");
                      setVenueName("");
                      setPhone("");
                    }}
                  >
                    Submit Another Venue
                  </AnimatedButton>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-xs sm:text-sm text-slate-body">
                    Fill in your banquet or marquee details below and our team
                    will get right back to you.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="center-popup-name"
                        className="block text-xs font-bold text-ink mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="center-popup-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Tariq Mahmood"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="center-popup-venue"
                        className="block text-xs font-bold text-ink mb-1.5"
                      >
                        Banquet / Marquee Name
                      </label>
                      <input
                        id="center-popup-venue"
                        type="text"
                        required
                        value={venueName}
                        onChange={(e) => setVenueName(e.target.value)}
                        placeholder="e.g. Grand Palace Banquet"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="center-popup-phone"
                        className="block text-xs font-bold text-ink mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="center-popup-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 300 0000000"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="center-popup-halls"
                        className="block text-xs font-bold text-ink mb-1.5"
                      >
                        Number of Halls / Lawns
                      </label>
                      <select
                        id="center-popup-halls"
                        value={hallsCount}
                        onChange={(e) => setHallsCount(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink focus:outline-none focus:border-brand transition-colors"
                      >
                        <option value="1 Hall">1 Hall</option>
                        <option value="2-4 Halls">2–4 Halls</option>
                        <option value="5+ Halls / Multi-Branch">
                          5+ Halls / Multi-Branch
                        </option>
                      </select>
                    </div>
                  </div>

                  <AnimatedButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    showArrow
                    className="w-full mt-2"
                  >
                    Confirm Request
                  </AnimatedButton>
                </form>
              )}
            </div>

            {/* Footer Switch to Software Popup */}
            <div className="px-6 py-4 bg-canvas border-t border-cool-border flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-body">
                Want to see screens first?
              </span>
              <button
                type="button"
                onClick={openSoftwarePopup}
                className="bms-link-underline text-xs font-bold text-brand-hover hover:text-ink cursor-pointer"
              >
                <span>Open Software Pics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
