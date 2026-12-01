"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { HERO_DATA } from "@/data/site-data";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function HeroSection() {
  const { openFormPopup, openSoftwarePopup, openDemoPopup } = useDemoModal();
  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-linear-to-b from-royal via-royal-mid to-royal text-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-18 lg:pb-28 scroll-mt-24"
    >
      {/* Architectural Grid & Ambient Orange/Indigo Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bms-hero-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[620px] h-[420px] rounded-full bg-brand/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[520px] h-[360px] rounded-full bg-royal-light/50 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-xs sm:text-sm font-semibold text-brand-bright shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{HERO_DATA.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.1]"
            >
              {HERO_DATA.headlineStart}{" "}
              <span className="text-brand-bright relative inline-block">
                {HERO_DATA.headlineAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              {HERO_DATA.description}
            </motion.p>

            {/* Key Value Pills */}
            <motion.ul
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-medium text-slate-100"
            >
              {HERO_DATA.highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-bright shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* Primary & Secondary CTAs (Swapped: Explore Software Tour + Request a Demo, Get Started Now below) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pt-2 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <AnimatedButton
                  type="button"
                  variant="primary"
                  size="lg"
                  showArrow
                  onClick={openSoftwarePopup}
                  className="w-full sm:w-auto"
                >
                  {HERO_DATA.secondaryCta.label}
                </AnimatedButton>
                <AnimatedButton
                  type="button"
                  variant="outline-light"
                  size="lg"
                  onClick={openDemoPopup}
                  className="w-full sm:w-auto"
                >
                  Request a Demo
                </AnimatedButton>
              </div>

              <div>
                <button
                  type="button"
                  onClick={openFormPopup}
                  className="bms-link-underline text-sm font-semibold text-brand-bright hover:text-white cursor-pointer"
                >
                  <span>{HERO_DATA.primaryCta.label} →</span>
                </button>
              </div>
            </motion.div>

            {/* Quick Trust Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36 }}
              className="pt-4 border-t border-white/12 flex flex-wrap items-center gap-6 sm:gap-8"
            >
              {HERO_DATA.quickMetrics.map((m) => (
                <div key={m.label}>
                  <p className="text-xl sm:text-2xl font-extrabold text-white font-mono tabular-nums">
                    {m.value}
                  </p>
                  <p className="text-xs text-slate-300">{m.label}</p>
                </div>
              ))}
              <AnimatedLink
                href="#clients"
                tone="light"
                showIcon
                className="text-xs sm:text-sm ml-auto"
              >
                View 40+ clients
              </AnimatedLink>
            </motion.div>
          </div>

          {/* Right Software Preview Column */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Outer Glow Ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-3xl bg-linear-to-tr from-brand/30 via-white/10 to-brand-bright/20 blur-xl opacity-70"
            />

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative rounded-2xl bg-white/10 backdrop-blur-md p-2.5 sm:p-3 border border-white/20 shadow-[0_32px_80px_-18px_rgba(0,0,0,0.6)]"
            >
              {/* Browser Window Top Bar */}
              <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-xl bg-royal/90 border border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[11px] font-mono text-slate-300">
                  app.eventrabms.com
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live
                </span>
              </div>

              <div className="relative aspect-16/9 w-full overflow-hidden rounded-xl border border-white/15 bg-royal">
                <Image
                  src={HERO_DATA.heroImage.src}
                  alt={HERO_DATA.heroImage.alt}
                  fill
                  preload
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </motion.div>

            {/* Floating Stat Card Bottom-Left */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-6 -left-4 bg-surface text-ink border border-cool-border rounded-2xl px-4 py-3 shadow-2xl"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-tint text-brand flex items-center justify-center shrink-0 border border-brand/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-muted uppercase tracking-wider">
                  Conflict Protection
                </p>
                <p className="text-sm font-extrabold text-ink font-mono tabular-nums">
                  Zero Double-Bookings
                </p>
              </div>
            </motion.div>

            {/* Floating Live Occupancy Card Top-Right */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 5,
                delay: 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden sm:flex items-center gap-2.5 absolute -top-5 -right-3 bg-brand text-white border border-brand-bright/50 rounded-2xl px-4 py-2.5 shadow-xl"
            >
              <Activity className="w-4 h-4" />
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <Building2 className="w-3.5 h-3.5" />
                <span>40+ Active Banquet Venues</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
