"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, PlayCircle, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/site-data";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function RequestDemoModal() {
  const { activeDrawer, closePopup } = useDemoModal();
  const isOpen = activeDrawer === "demo";

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [banquetName, setBanquetName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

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
    if (!name.trim() || !banquetName.trim() || !email.trim() || !phone.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setBanquetName("");
    setEmail("");
    setPhone("");
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closePopup}
          className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-5 bg-royal/70 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Request a Demo"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-surface text-ink border border-cool-border shadow-[0_32px_90px_-15px_rgba(8,19,71,0.65)] overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-royal text-white border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm shrink-0">
                  <PlayCircle className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-bright truncate">
                    {SITE_CONFIG.name} • Live Walkthrough
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white truncate">
                    Request a Demo
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={closePopup}
                aria-label="Close Request a Demo popup"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 hover:bg-brand text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </motion.button>
            </div>

            {/* Compact 4-Field Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 text-center space-y-4"
                >
                  <div className="w-13 h-13 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-extrabold text-ink">
                    Demo Request Received!
                  </h3>
                  <p className="text-sm text-slate-body leading-relaxed">
                    Thank you, <span className="font-semibold text-ink">{name}</span>.
                    We will reach out for{" "}
                    <span className="font-semibold text-ink">{banquetName}</span>{" "}
                    at <span className="font-mono font-semibold text-ink">{phone}</span>{" "}
                    and <span className="font-semibold text-ink">{email}</span>.
                  </p>
                  <AnimatedButton
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={resetForm}
                  >
                    Submit Another Request
                  </AnimatedButton>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <p className="text-xs sm:text-sm text-slate-body">
                    Enter your details below to schedule a quick live software
                    demo for your banquet.
                  </p>

                  <div>
                    <label
                      htmlFor="demo-cta-name"
                      className="block text-xs font-bold text-ink mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="demo-cta-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-cta-banquet"
                      className="block text-xs font-bold text-ink mb-1"
                    >
                      Banquet Name
                    </label>
                    <input
                      id="demo-cta-banquet"
                      type="text"
                      required
                      value={banquetName}
                      onChange={(e) => setBanquetName(e.target.value)}
                      placeholder="Enter banquet / marquee name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-cta-email"
                      className="block text-xs font-bold text-ink mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="demo-cta-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@yourbanquet.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-cta-phone"
                      className="block text-xs font-bold text-ink mb-1"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="demo-cta-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 000 0000"
                      className={inputClass}
                    />
                  </div>

                  <AnimatedButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    showArrow
                    className="w-full mt-2"
                  >
                    Request a Demo
                  </AnimatedButton>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
