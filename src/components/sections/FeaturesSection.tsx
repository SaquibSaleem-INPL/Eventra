"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  BellRing,
  CalendarRange,
  Check,
  ReceiptText,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { FEATURES_DATA, type FeatureItem } from "@/data/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedLink } from "@/components/ui/AnimatedLink";

const ICON_MAP: Record<FeatureItem["icon"], typeof CalendarRange> = {
  calendar: CalendarRange,
  utensils: UtensilsCrossed,
  receipt: ReceiptText,
  users: Users,
  chart: BarChart3,
  bell: BellRing,
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-18 sm:py-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Core Software Modules"
          title="Everything Needed to Run a"
          accentWord="Modern Banquet"
          description="Built in a clean modular architecture for front-desk booking agents, kitchen chefs, floor supervisors, and venue owners."
        />

        {/* Modern Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {FEATURES_DATA.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon];
            const isWide = Boolean(feature.spanWide);
            return (
              <Reveal
                key={feature.id}
                delay={index * 0.06}
                className={isWide ? "lg:col-span-6" : "md:col-span-1 lg:col-span-3"}
              >
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`group relative h-full flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-300 overflow-hidden ${
                    isWide
                      ? "bg-surface border-cool-border shadow-[0_14px_38px_-16px_rgba(8,19,71,0.12)] hover:border-brand/70 hover:shadow-[0_24px_50px_-16px_rgba(255,107,0,0.18)]"
                      : "bg-surface border-cool-border shadow-xs hover:border-brand/70 hover:shadow-[0_20px_44px_-16px_rgba(8,19,71,0.14)]"
                  }`}
                >
                  {/* Subtle Top Gradient Bar on Hover */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-royal via-brand to-brand-bright opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-royal text-white flex items-center justify-center border border-royal-light shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 group-hover:bg-brand group-hover:border-brand-bright">
                        <Icon className="w-5.5 h-5.5" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-tint text-brand-hover border border-brand/20">
                        {feature.highlight}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight mb-2.5 group-hover:text-brand-hover transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-body leading-relaxed">
                      {feature.description}
                    </p>

                    {feature.miniStats && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {feature.miniStats.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-canvas border border-cool-border text-ink"
                          >
                            <Check className="w-3.5 h-3.5 text-brand" />
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-cool-border/80 flex items-center justify-between">
                    <AnimatedLink
                      href={feature.anchorHref}
                      tone="dark"
                      showIcon
                      className="text-sm font-semibold"
                    >
                      Explore module
                    </AnimatedLink>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
