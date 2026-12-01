"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Monitor,
  MoveHorizontal,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SHOWCASE_TABS, SITE_CONFIG } from "@/data/site-data";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function RightSoftwarePopup() {
  const { activeDrawer, closePopup, openFormPopup } = useDemoModal();
  const isOpen = activeDrawer === "software";
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closePopup]);

  const currentScreen = SHOWCASE_TABS[slideIndex] ?? SHOWCASE_TABS[0];

  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % SHOWCASE_TABS.length);
  const prevSlide = () =>
    setSlideIndex(
      (prev) => (prev - 1 + SHOWCASE_TABS.length) % SHOWCASE_TABS.length
    );

  const handleImageDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45) {
      nextSlide();
    } else if (info.offset.x > 45) {
      prevSlide();
    }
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
          className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6 bg-royal/75 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Eventra Software Screenshots Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-royal text-white border border-white/15 shadow-[0_36px_100px_-15px_rgba(0,0,0,0.7)] overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 bg-royal-mid border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm">
                  <Monitor className="w-4.5 h-4.5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-bright flex items-center gap-1.5">
                    <MoveHorizontal className="w-3.5 h-3.5" />
                    <span>{SITE_CONFIG.name} • Software Preview</span>
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white">
                    {currentScreen.label}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={closePopup}
                aria-label="Close software popup"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </motion.button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7 max-h-[76vh] overflow-y-auto space-y-5">
              {/* Screen Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {SHOWCASE_TABS.map((tab, idx) => {
                  const active = idx === slideIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                        active
                          ? "bg-brand text-white border-brand-bright shadow-sm"
                          : "bg-white/8 text-slate-200 border-white/15 hover:bg-white/15"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Swipeable Software Screenshot Stage */}
                <div className="lg:col-span-7 space-y-3.5">
                  <div className="relative rounded-2xl bg-surface p-2 border border-white/20 shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentScreen.id}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.25}
                        onDragEnd={handleImageDragEnd}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -40 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="relative aspect-16/9 w-full rounded-xl overflow-hidden bg-canvas"
                      >
                        <Image
                          src={currentScreen.imageSrc}
                          alt={currentScreen.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 520px"
                          className="object-cover object-top pointer-events-none select-none"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Prev / Next Controls + Dots */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={prevSlide}
                        aria-label="Previous software image"
                        className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={nextSlide}
                        aria-label="Next software image"
                        className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>

                    <div className="flex items-center gap-2">
                      {SHOWCASE_TABS.map((tab, idx) => (
                        <button
                          key={tab.id}
                          type="button"
                          aria-label={`Select ${tab.label}`}
                          onClick={() => setSlideIndex(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === slideIndex
                              ? "w-7 bg-brand"
                              : "w-2 bg-white/30 hover:bg-white/60"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-5 rounded-2xl bg-white/8 border border-white/12 p-5 space-y-3.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-brand/20 text-brand-bright border border-brand/35">
                    {currentScreen.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-white leading-snug">
                    {currentScreen.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentScreen.description}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {currentScreen.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-xs text-slate-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-bright shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer Switch to Inquiry Form Popup */}
            <div className="px-5 sm:px-7 py-4 bg-royal-mid border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-300">
                Swipe image left/right, or get started today:
              </span>
              <AnimatedButton
                type="button"
                variant="primary"
                size="sm"
                showArrow
                onClick={openFormPopup}
              >
                Open Inquiry Form
              </AnimatedButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
