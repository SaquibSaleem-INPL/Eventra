"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MoveHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { SHOWCASE_TABS, SITE_CONFIG } from "@/data/site-data";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function SwipeDemoPopup() {
  const { isOpen, activePane, setActivePane, closeDemoModal } = useDemoModal();
  const [slideIndex, setSlideIndex] = useState(0);

  // Demo form state
  const [submitted, setSubmitted] = useState(false);
  const [contactName, setContactName] = useState("");
  const [venueName, setVenueName] = useState("");
  const [phone, setPhone] = useState("");
  const [hallsCount, setHallsCount] = useState("2-4 Halls");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDemoModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDemoModal]);

  const currentScreen = SHOWCASE_TABS[slideIndex] ?? SHOWCASE_TABS[0];

  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % SHOWCASE_TABS.length);
  const prevSlide = () =>
    setSlideIndex(
      (prev) => (prev - 1 + SHOWCASE_TABS.length) % SHOWCASE_TABS.length
    );

  // Swipe right/left on software picture panel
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

  // Swipe between Left Form and Right Software Picture on mobile/tablet
  const handlePaneDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55) {
      setActivePane("software");
    } else if (info.offset.x > 55) {
      setActivePane("form");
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
          className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-6 bg-royal/75 backdrop-blur-md"
          onClick={closeDemoModal}
          role="dialog"
          aria-modal="true"
          aria-label="Eventra Interactive Software & Demo Form"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-3xl bg-surface border border-cool-border shadow-[0_36px_100px_-20px_rgba(8,19,71,0.65)] overflow-hidden"
          >
            {/* Top Modal Header + Mobile Swipe Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-royal text-white border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand text-white text-[11px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  <span>{SITE_CONFIG.name}</span>
                </span>
                <span className="text-sm font-bold text-slate-100 hidden sm:inline">
                  Swipe Software Preview &amp; Book Live Demo
                </span>
              </div>

              {/* Left = Form | Right = Software Picture Swipe Pill */}
              <div className="flex items-center gap-2 lg:hidden bg-white/10 p-1 rounded-xl border border-white/15">
                <button
                  type="button"
                  onClick={() => setActivePane("form")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activePane === "form"
                      ? "bg-brand text-white"
                      : "text-slate-200 hover:text-white"
                  }`}
                >
                  ← Form Fill
                </button>
                <button
                  type="button"
                  onClick={() => setActivePane("software")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activePane === "software"
                      ? "bg-brand text-white"
                      : "text-slate-200 hover:text-white"
                  }`}
                >
                  Software Pic →
                </button>
              </div>

              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={closeDemoModal}
                aria-label="Close popup"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </motion.button>
            </div>

            {/* Split Content: Left = Form Fill, Right = Swipeable Software Images */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={handlePaneDragEnd}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* LEFT SIDE: Form Fill */}
              <div
                className={`lg:col-span-5 p-6 sm:p-8 bg-surface flex flex-col justify-center ${
                  activePane === "form" ? "block" : "hidden lg:flex"
                }`}
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-6 text-center space-y-4"
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-extrabold text-ink">
                      Demo Booked Successfully!
                    </h3>
                    <p className="text-sm text-slate-body">
                      Thank you,{" "}
                      <span className="font-semibold text-ink">
                        {contactName}
                      </span>
                      . Our team will reach out for{" "}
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
                      Book Another Venue
                    </AnimatedButton>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand mb-1">
                        Left Side • Quick Demo Form
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
                        Book Your Live Demo
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-body mt-1">
                        Fill your venue details while swiping our software
                        screens on the right.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="popup-name"
                        className="block text-xs font-bold text-ink mb-1"
                      >
                        Your Name
                      </label>
                      <input
                        id="popup-name"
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
                        htmlFor="popup-venue"
                        className="block text-xs font-bold text-ink mb-1"
                      >
                        Banquet / Marquee Name
                      </label>
                      <input
                        id="popup-venue"
                        type="text"
                        required
                        value={venueName}
                        onChange={(e) => setVenueName(e.target.value)}
                        placeholder="e.g. Grand Palace Banquet"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="popup-phone"
                          className="block text-xs font-bold text-ink mb-1"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="popup-phone"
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
                          htmlFor="popup-halls"
                          className="block text-xs font-bold text-ink mb-1"
                        >
                          Halls / Lawns
                        </label>
                        <select
                          id="popup-halls"
                          value={hallsCount}
                          onChange={(e) => setHallsCount(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink focus:outline-none focus:border-brand transition-colors"
                        >
                          <option value="1 Hall">1 Hall</option>
                          <option value="2-4 Halls">2–4 Halls</option>
                          <option value="5+ Halls">5+ Halls</option>
                        </select>
                      </div>
                    </div>

                    <AnimatedButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      showArrow
                      className="w-full mt-1"
                    >
                      Confirm Demo Booking
                    </AnimatedButton>
                  </form>
                )}
              </div>

              {/* RIGHT SIDE: Swipeable Software Pictures */}
              <div
                className={`lg:col-span-7 bg-royal-mid text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden ${
                  activePane === "software" ? "block" : "hidden lg:flex"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-bright">
                      <MoveHorizontal className="w-3.5 h-3.5" />
                      <span>Right Side • Swipe Software Screens</span>
                    </span>
                    <h4 className="text-lg font-extrabold text-white mt-0.5">
                      {currentScreen.label}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={prevSlide}
                      aria-label="Previous software screenshot"
                      className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={nextSlide}
                      aria-label="Next software screenshot"
                      className="w-9 h-9 rounded-xl bg-white/10 hover:bg-brand text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Draggable / Swipeable Screenshot Frame */}
                <div className="relative rounded-2xl bg-surface p-2 border border-white/20 shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing">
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
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative aspect-16/9 w-full rounded-xl overflow-hidden bg-canvas"
                    >
                      <Image
                        src={currentScreen.imageSrc}
                        alt={currentScreen.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover object-top pointer-events-none select-none"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Screen Description & Swipe Dots */}
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                    {currentScreen.title}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    {SHOWCASE_TABS.map((tab, idx) => (
                      <button
                        key={tab.id}
                        type="button"
                        aria-label={`View ${tab.label}`}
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
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
