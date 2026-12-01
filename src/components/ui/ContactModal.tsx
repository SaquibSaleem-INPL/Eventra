"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  PhoneCall,
  Send,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/site-data";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function ContactModal() {
  const { activeDrawer, closePopup, openFormPopup } = useDemoModal();
  const isOpen = activeDrawer === "contact";

  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closePopup]);

  const handleCopy = async (value: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSent(true);
  };

  const resetForm = () => {
    setSent(false);
    setName("");
    setContact("");
    setMessage("");
  };

  const whatsappUrl = `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(
    "Hi Eventra team, I would like to know more about the Banquet Management System."
  )}`;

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
          aria-label="Contact Eventra Sales"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-surface text-ink border border-cool-border shadow-[0_32px_90px_-15px_rgba(8,19,71,0.65)] overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-royal text-white border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-bright truncate">
                    {SITE_CONFIG.name} • Direct Sales Desk
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white truncate">
                    Contact Our Banquet Software Team
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={closePopup}
                aria-label="Close contact popup"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 hover:bg-brand text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </motion.button>
            </div>

            {/* Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                {/* Left: 1-Click Direct Contact Channels */}
                <div className="md:col-span-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                    Instant Connect
                  </p>

                  {/* WhatsApp Card */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 hover:border-emerald-400 hover:-translate-y-0.5 transition-all"
                  >
                    <span className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-emerald-950">
                        WhatsApp Sales Chat
                      </p>
                      <p className="text-[11px] text-emerald-700 truncate">
                        Fastest reply • Instant quote
                      </p>
                    </div>
                  </a>

                  {/* Phone Card with Copy */}
                  <div className="p-3.5 rounded-2xl bg-canvas border border-cool-border space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="inline-flex items-center gap-2 text-xs font-bold text-ink hover:text-brand-hover transition-colors"
                      >
                        <PhoneCall className="w-4 h-4 text-brand" />
                        <span>{SITE_CONFIG.phone}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(SITE_CONFIG.phone, "phone")}
                        aria-label="Copy phone number"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-lg bg-surface border border-cool-border hover:border-brand text-slate-body hover:text-ink cursor-pointer"
                      >
                        {copiedField === "phone" ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-muted">
                      Mon–Sat • 10:00 AM – 8:00 PM
                    </p>
                  </div>

                  {/* Email Card with Copy */}
                  <div className="p-3.5 rounded-2xl bg-canvas border border-cool-border space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="inline-flex items-center gap-2 text-xs font-bold text-ink hover:text-brand-hover transition-colors min-w-0"
                      >
                        <Mail className="w-4 h-4 text-brand shrink-0" />
                        <span className="truncate">{SITE_CONFIG.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(SITE_CONFIG.email, "email")}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-lg bg-surface border border-cool-border hover:border-brand text-slate-body hover:text-ink shrink-0 cursor-pointer"
                      >
                        {copiedField === "email" ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-muted">
                      Custom pricing &amp; multi-branch inquiries
                    </p>
                  </div>
                </div>

                {/* Right: Quick Callback / Message Form */}
                <div className="md:col-span-7 rounded-2xl bg-canvas border border-cool-border p-4 sm:p-5">
                  {sent ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-6 text-center space-y-3"
                    >
                      <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-extrabold text-ink">
                        Message Sent!
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-body">
                        Thanks, <span className="font-semibold text-ink">{name}</span>.
                        Our team will reply shortly via{" "}
                        <span className="font-semibold text-ink">{contact}</span>.
                      </p>
                      <AnimatedButton
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={resetForm}
                      >
                        Send Another Message
                      </AnimatedButton>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <div>
                        <h3 className="text-sm sm:text-base font-extrabold text-ink">
                          Send a Quick Message
                        </h3>
                        <p className="text-[11px] text-slate-muted">
                          Ask about pricing, setup timeline, or custom features
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-modal-name"
                          className="block text-xs font-bold text-ink mb-1"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-modal-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-modal-info"
                          className="block text-xs font-bold text-ink mb-1"
                        >
                          Phone / Email
                        </label>
                        <input
                          id="contact-modal-info"
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="+92 300 000 0000 or email"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-modal-msg"
                          className="block text-xs font-bold text-ink mb-1"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-modal-msg"
                          rows={3}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your banquet or question..."
                          className={`${inputClass} resize-none`}
                        />
                      </div>

                      <AnimatedButton
                        type="submit"
                        variant="primary"
                        size="md"
                        className="w-full"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </AnimatedButton>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="shrink-0 px-4 sm:px-6 py-3 sm:py-3.5 bg-canvas border-t border-cool-border flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-body">
                Prefer a guided software walkthrough?
              </span>
              <button
                type="button"
                onClick={openFormPopup}
                className="bms-link-underline text-xs font-bold text-brand-hover hover:text-ink cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
