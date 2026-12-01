"use client";

import { motion, type PanInfo } from "framer-motion";
import { ClipboardEdit, Monitor } from "lucide-react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function EdgeSwipeHandles() {
  const { activeDrawer, openFormPopup, openSoftwarePopup } = useDemoModal();

  const handleLeftDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x > 20) {
      openFormPopup();
    }
  };

  const handleRightDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -20) {
      openSoftwarePopup();
    }
  };

  if (activeDrawer !== "closed") return null;

  return (
    <>
      {/* LEFT EDGE HANDLE — Swipe Right or Click to Open Inquiry Form */}
      <motion.div
        initial={{ x: -10, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.35 }}
        drag="x"
        dragConstraints={{ left: 0, right: 36 }}
        dragSnapToOrigin
        onDragEnd={handleLeftDragEnd}
        className="fixed left-0 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-40"
      >
        <motion.button
          type="button"
          onClick={openFormPopup}
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Open Inquiry Form Popup"
          className="group flex flex-col items-center gap-1.5 sm:gap-2 py-2.5 px-1.5 sm:py-3.5 sm:px-2.5 rounded-r-xl sm:rounded-r-2xl bg-royal text-white border border-l-0 border-brand/60 shadow-[6px_10px_30px_-6px_rgba(8,19,71,0.55)] hover:bg-royal-mid transition-colors cursor-pointer"
        >
          <ClipboardEdit className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-bright transition-transform group-hover:scale-110" />
          <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-100">
            Get Software
          </span>
        </motion.button>
      </motion.div>

      {/* RIGHT EDGE HANDLE — Swipe Left or Click to Open Software Images */}
      <motion.div
        initial={{ x: 10, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.35 }}
        drag="x"
        dragConstraints={{ left: -36, right: 0 }}
        dragSnapToOrigin
        onDragEnd={handleRightDragEnd}
        className="fixed right-0 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-40"
      >
        <motion.button
          type="button"
          onClick={openSoftwarePopup}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Open Software Preview Images Popup"
          className="group flex flex-col items-center gap-1.5 sm:gap-2 py-2.5 px-1.5 sm:py-3.5 sm:px-2.5 rounded-l-xl sm:rounded-l-2xl bg-brand text-white border border-r-0 border-brand-bright/60 shadow-[-6px_10px_30px_-6px_rgba(255,107,0,0.55)] hover:bg-brand-hover transition-colors cursor-pointer"
        >
          <Monitor className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white transition-transform group-hover:scale-110" />
          <span className="[writing-mode:vertical-rl] text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-white">
            Software Images
          </span>
        </motion.button>
      </motion.div>
    </>
  );
}
