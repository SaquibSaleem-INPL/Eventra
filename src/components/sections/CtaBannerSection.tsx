"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ClipboardEdit,
  Layers,
  MonitorPlay,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { SHOWCASE_TABS } from "@/data/site-data";
import { useDemoModal } from "@/components/providers/DemoModalProvider";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBannerSection() {
  const { openFormPopup, openSoftwarePopup, openDemoPopup } = useDemoModal();
  const preview = SHOWCASE_TABS[0];

  return (
    <section
      id="cta-banner"
      aria-label="Interactive Call to Action"
      className="py-18 sm:py-24 bg-surface border-y border-cool-border scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl bg-linear-to-br from-royal via-royal-mid to-royal text-white p-7 sm:p-10 lg:p-12 border border-white/15 shadow-[0_28px_70px_-20px_rgba(8,19,71,0.45)] relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand/20 blur-[120px]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              {/* Left CTA Copy */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand/20 border border-brand/35 text-xs font-bold uppercase tracking-wider text-brand-bright">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Quick Edge Popups • Swipe Either Side</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  See Every Screen Live &amp;{" "}
                  <span className="text-brand-bright">
                    Get Eventra for Your Banquet
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  Explore Eventra&apos;s software screens or submit a quick
                  software inquiry for your banquet halls and marquees.
                </p>

                <div className="pt-2 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <AnimatedButton
                      type="button"
                      variant="primary"
                      size="lg"
                      showArrow
                      onClick={openFormPopup}
                      className="w-full sm:w-auto"
                    >
                      <ClipboardEdit className="w-4.5 h-4.5" />
                      <span>Request Software Setup</span>
                    </AnimatedButton>

                    <AnimatedButton
                      type="button"
                      variant="white"
                      size="lg"
                      showArrow
                      onClick={openDemoPopup}
                      className="w-full sm:w-auto"
                    >
                      <span>Request a Demo</span>
                    </AnimatedButton>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={openSoftwarePopup}
                      className="bms-link-underline inline-flex items-center gap-2 text-sm font-semibold text-brand-bright hover:text-white cursor-pointer"
                    >
                      <MonitorPlay className="w-4 h-4" />
                      <span>Explore Product Tour →</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interactive Clickable Card */}
              <div className="lg:col-span-6">
                <motion.button
                  type="button"
                  whileHover={{ y: -5, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={openSoftwarePopup}
                  className="group w-full text-left rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-3 hover:border-brand-bright transition-all cursor-pointer shadow-xl"
                >
                  <div className="flex items-center justify-between px-2 pb-2.5 text-xs text-slate-200">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Layers className="w-3.5 h-3.5 text-brand-bright" />
                      <span>Click to Explore Live Product Features</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-brand-bright group-hover:translate-x-1 transition-transform">
                      <span>Preview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="relative aspect-16/9 w-full rounded-xl overflow-hidden border border-white/15 bg-canvas">
                    <Image
                      src={preview.imageSrc}
                      alt={preview.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
