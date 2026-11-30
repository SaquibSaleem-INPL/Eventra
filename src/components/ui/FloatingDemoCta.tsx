"use client";

import { AnimatePresence, motion } from "framer-motion";
import { PanelRightOpen } from "lucide-react";
import { useEffect, useState } from "react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function FloatingDemoCta() {
  const { openDemoModal } = useDemoModal();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="fixed bottom-5 right-5 z-40"
        >
          <motion.button
            type="button"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openDemoModal("software")}
            className="bms-btn-shine group inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-brand text-white font-bold text-xs sm:text-sm shadow-[0_14px_34px_-6px_rgba(255,107,0,0.65)] border border-brand-bright/50 cursor-pointer"
          >
            <PanelRightOpen className="w-4 h-4 transition-transform duration-200 group-hover:rotate-6" />
            <span>Preview &amp; Book Demo</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
