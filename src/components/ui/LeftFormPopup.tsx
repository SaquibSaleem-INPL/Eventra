"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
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

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -70) {
      closePopup();
    }
  };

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
          className="fixed inset-0 z-100 flex justify-start bg-royal/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Eventra Demo Booking Form"
        >
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            drag="x"
            dragConstraints={{ left: -240, right: 0 }}
            dragElastic={0.08}
            onDragEnd={handleDragEnd}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md h-full bg-surface text-ink border-r border-cool-border shadow-[24px_0_70px_-15px_rgba(8,19,71,0.5)] flex flex-col justify-between overflow-y-auto"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between px-6 py-5 bg-royal text-white border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-brand text-white flex items-center justify-center">
                    <ClipboardEdit className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-bright">
                      {SITE_CONFIG.name} • Demo Form
                    </p>
                    <p className="text-sm font-bold text-white">
                      Book Your Live Walkthrough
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
              <div className="p-6 sm:p-7">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-extrabold text-ink">
                      Demo Request Confirmed!
                    </h3>
                    <p className="text-sm text-slate-body">
                      Thank you,{" "}
                      <span className="font-semibold text-ink">
                        {contactName}
                      </span>
                      . We will call{" "}
                      <span className="font-semibold text-ink">
                        {venueName}
                      </span>{" "}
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
                      Fill in your banquet or marquee details below. Swipe left
                      anytime to close.
                    </p>

                    <div>
                      <label
                        htmlFor="left-popup-name"
                        className="block text-xs font-bold text-ink mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="left-popup-name"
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
                        htmlFor="left-popup-venue"
                        className="block text-xs font-bold text-ink mb-1.5"
                      >
                        Banquet / Marquee Name
                      </label>
                      <input
                        id="left-popup-venue"
                        type="text"
                        required
                        value={venueName}
                        onChange={(e) => setVenueName(e.target.value)}
                        placeholder="e.g. Grand Palace Banquet"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="left-popup-phone"
                        className="block text-xs font-bold text-ink mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="left-popup-phone"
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
                        htmlFor="left-popup-halls"
                        className="block text-xs font-bold text-ink mb-1.5"
                      >
                        Number of Halls / Lawns
                      </label>
                      <select
                        id="left-popup-halls"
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

                    <AnimatedButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      showArrow
                      className="w-full mt-2"
                    >
                      Confirm Demo Request
                    </AnimatedButton>
                  </form>
                )}
              </div>
            </div>

            {/* Footer Switch to Right Software Popup */}
            <div className="p-5 bg-canvas border-t border-cool-border flex items-center justify-between gap-3">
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
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
