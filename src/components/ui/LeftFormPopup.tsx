"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ClipboardEdit, X } from "lucide-react";
import { useEffect } from "react";
import { SITE_CONFIG } from "@/data/site-data";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { SoftwareInquiryForm } from "@/components/ui/SoftwareInquiryForm";

export function LeftFormPopup() {
  const { activeDrawer, closePopup, openSoftwarePopup } = useDemoModal();
  const isOpen = activeDrawer === "form";

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closePopup]);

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
          aria-label="Eventra Software Inquiry Form"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[95vw] max-w-2xl rounded-3xl bg-surface text-ink border border-cool-border shadow-[0_32px_90px_-15px_rgba(8,19,71,0.65)] overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4.5 bg-royal text-white border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm">
                  <ClipboardEdit className="w-4.5 h-4.5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-bright">
                    {SITE_CONFIG.name} • Software Inquiry
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white">
                    Request Eventra Software for Your Venue
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={closePopup}
                aria-label="Close software inquiry popup"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </motion.button>
            </div>

            {/* Form Body */}
            <div className="p-6 sm:p-7 max-h-[76vh] overflow-y-auto">
              <SoftwareInquiryForm idPrefix="modal" />
            </div>

            {/* Footer Switch to Software Preview */}
            <div className="px-6 py-4 bg-canvas border-t border-cool-border flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-body">
                Want to view software screens first?
              </span>
              <button
                type="button"
                onClick={openSoftwarePopup}
                className="bms-link-underline text-xs font-bold text-brand-hover hover:text-ink cursor-pointer"
              >
                <span>Open Software Images</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
