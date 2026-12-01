"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Maximize2,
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
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          closePopup();
        }
      } else if (e.key === "ArrowRight") {
        setSlideIndex((prev) => (prev + 1) % SHOWCASE_TABS.length);
      } else if (e.key === "ArrowLeft") {
        setSlideIndex(
          (prev) => (prev - 1 + SHOWCASE_TABS.length) % SHOWCASE_TABS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, lightboxOpen, closePopup]);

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
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closePopup}
            className="fixed inset-0 z-100 flex items-center justify-center p-2.5 sm:p-4 lg:p-6 bg-royal/75 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Eventra Software Screenshots Preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl bg-royal text-white border border-white/15 shadow-[0_36px_100px_-15px_rgba(0,0,0,0.72)] overflow-hidden"
            >
              {/* Header */}
              <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-royal-mid border-b border-white/10">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm shrink-0">
                    <Monitor className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-bright flex items-center gap-1.5 truncate">
                      <MoveHorizontal className="w-3.5 h-3.5 shrink-0" />
                      <span>{SITE_CONFIG.name} • Product Features Tour</span>
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white truncate">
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
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 hover:bg-brand text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                </motion.button>
              </div>

              {/* Scroll-Safe Responsive Body */}
              <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-4">
                {/* Screen Selector Pills (Single-line scrollable on small phones, wraps on sm+) */}
                <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  {SHOWCASE_TABS.map((tab, idx) => {
                    const active = idx === slideIndex;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        className={`shrink-0 px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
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

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
                  {/* Swipeable & Click-to-Open Software Screenshot Stage */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="group relative rounded-2xl bg-surface p-2 border border-white/20 shadow-2xl overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentScreen.id}
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.22}
                          onDragEnd={handleImageDragEnd}
                          initial={{ opacity: 0, x: 40 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -40 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="relative aspect-16/9 w-full rounded-xl overflow-hidden bg-canvas cursor-pointer"
                          onClick={() => setLightboxOpen(true)}
                        >
                          <Image
                            src={currentScreen.imageSrc}
                            alt={currentScreen.imageAlt}
                            fill
                            loading="eager"
                            sizes="(max-width: 1024px) 100vw, 620px"
                            className="object-cover object-top select-none transition-transform duration-500 group-hover:scale-[1.015]"
                          />

                          {/* Click-to-Expand Overlay Badge */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLightboxOpen(true);
                            }}
                            aria-label="Open full-size image"
                            className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-royal/90 hover:bg-brand text-white text-[11px] sm:text-xs font-semibold border border-white/20 shadow-lg backdrop-blur-xs transition-all cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Open Full Image</span>
                          </button>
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
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 hover:bg-brand text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={nextSlide}
                          aria-label="Next software image"
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 hover:bg-brand text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      </div>

                      <div className="flex items-center gap-1.5 sm:gap-2">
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
                  <div className="lg:col-span-5 rounded-2xl bg-white/8 border border-white/12 p-4 sm:p-5 space-y-2.5 sm:space-y-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-brand/20 text-brand-bright border border-brand/35">
                      {currentScreen.badge}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                      {currentScreen.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {currentScreen.description}
                    </p>
                    <ul className="space-y-2 pt-0.5">
                      {currentScreen.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs text-slate-100"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-bright shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer Switch to Inquiry Form Popup */}
              <div className="shrink-0 px-4 sm:px-6 py-3 sm:py-3.5 bg-royal-mid border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                <span className="text-[11px] sm:text-xs text-slate-300">
                  Click image to open full view, or request Eventra for your
                  banquet:
                </span>
                <AnimatedButton
                  type="button"
                  variant="primary"
                  size="sm"
                  showArrow
                  onClick={openFormPopup}
                >
                  Request Software Setup
                </AnimatedButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {isOpen && lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-110 flex flex-col items-center justify-between p-3 sm:p-6 bg-black/92 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${currentScreen.label} Full Image View`}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 w-full max-w-6xl flex items-center justify-between gap-4 text-white"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-bright truncate">
                  {currentScreen.badge}
                </p>
                <p className="text-sm sm:text-lg font-extrabold truncate">
                  {currentScreen.label} — Full Preview
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full image view"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/15 hover:bg-brand text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              </motion.button>
            </div>

            {/* Fullscreen Image Bounded Cleanly Inside Viewport */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="flex-1 min-h-0 w-full max-w-6xl my-3 flex items-center justify-center"
            >
              <div className="relative w-full h-full max-h-[76dvh] aspect-16/9 rounded-2xl overflow-hidden bg-surface border border-white/20 shadow-2xl">
                <Image
                  src={currentScreen.imageSrc}
                  alt={currentScreen.imageAlt}
                  fill
                  sizes="95vw"
                  className="object-contain bg-canvas"
                />
              </div>
            </motion.div>

            {/* Bottom Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 flex items-center gap-3"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={prevSlide}
                aria-label="Previous full image"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-brand text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Prev</span>
              </motion.button>
              <span className="text-xs font-mono text-slate-300">
                {slideIndex + 1} / {SHOWCASE_TABS.length}
              </span>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={nextSlide}
                aria-label="Next full image"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-brand text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
