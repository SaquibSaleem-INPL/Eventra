"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Monitor } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { SHOWCASE_TABS } from "@/data/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { Reveal } from "@/components/ui/Reveal";

export function SoftwareShowcaseSection() {
  const [activeId, setActiveId] = useState(SHOWCASE_TABS[0].id);
  const activeTab =
    SHOWCASE_TABS.find((t) => t.id === activeId) ?? SHOWCASE_TABS[0];

  return (
    <section
      id="showcase"
      className="py-18 sm:py-24 bg-royal text-white relative overflow-hidden scroll-mt-24"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bms-hero-grid opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[480px] h-[300px] rounded-full bg-brand/15 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          theme="dark"
          badge="Interactive Software Tour"
          title="Inside the"
          accentWord="Eventra Control Center"
          description="Switch through our core screens below to preview how your front desk, kitchen, and finance teams collaborate in real time."
        />

        {/* Animated Interactive Tab Switcher */}
        <Reveal className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {SHOWCASE_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveId(tab.id)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer border ${
                  isActive
                    ? "text-white border-brand-bright"
                    : "text-slate-200 bg-white/8 border-white/15 hover:border-brand-bright/60 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="showcase-active-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-brand rounded-xl -z-0 shadow-[0_8px_24px_-4px_rgba(255,107,0,0.55)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Monitor className="w-4 h-4" />
                  <span>{tab.label}</span>
                </span>
              </motion.button>
            );
          })}
        </Reveal>

        {/* Tab Content Panel */}
        <div className="rounded-3xl bg-white/6 backdrop-blur-md border border-white/15 p-5 sm:p-8 lg:p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Details Column */}
              <div className="lg:col-span-5 space-y-5">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand/20 text-brand-bright border border-brand/35">
                  {activeTab.badge}
                </span>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                  {activeTab.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeTab.description}
                </p>

                <ul className="space-y-3 pt-1">
                  {activeTab.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-100"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-brand-bright shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <AnimatedButton
                    href="#contact"
                    variant="primary"
                    size="md"
                    showArrow
                  >
                    Request Screen Walkthrough
                  </AnimatedButton>

                  <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/15">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                      {activeTab.metricLabel}
                    </p>
                    <p className="text-sm font-extrabold text-brand-bright font-mono">
                      {activeTab.metricValue}
                    </p>
                  </div>
                </div>
              </div>

              {/* Screenshot Frame Column */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-surface p-2 sm:p-3 border border-white/20 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] overflow-hidden">
                  <div className="relative aspect-16/9 w-full overflow-hidden rounded-xl border border-cool-border bg-canvas">
                    <Image
                      src={activeTab.imageSrc}
                      alt={activeTab.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
