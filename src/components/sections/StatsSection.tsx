"use client";

import { motion } from "framer-motion";
import { STATS_DATA } from "@/data/site-data";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

export function StatsSection() {
  return (
    <section
      aria-label="Key Performance Metrics"
      className="py-16 sm:py-20 bg-royal text-white relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-brand/15 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="h-full rounded-2xl bg-white/8 backdrop-blur-xs border border-white/14 p-6 sm:p-7 hover:border-brand-bright/70 hover:bg-white/12 transition-all"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-brand-bright tracking-tight">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-base font-bold text-white">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">
                  {stat.sublabel}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
