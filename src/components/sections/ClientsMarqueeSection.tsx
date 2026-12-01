"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";
import { CLIENT_VENUES, type ClientVenue } from "@/data/site-data";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedLink } from "@/components/ui/AnimatedLink";

function ClientCard({ client }: { client: ClientVenue }) {
  const initial = client.name.trim().charAt(0).toUpperCase();

  return (
    <div
      className={`group flex items-center gap-3.5 px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl border transition-all duration-300 shrink-0 ${
        client.featured
          ? "bg-royal text-white border-brand/50 shadow-md hover:-translate-y-1 hover:shadow-lg"
          : "bg-canvas text-ink border-cool-border hover:border-brand hover:bg-brand-tint/40 hover:-translate-y-1 shadow-2xs"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-extrabold text-sm transition-transform duration-300 group-hover:scale-105 ${
          client.featured
            ? "bg-brand text-white shadow-sm"
            : "bg-royal text-white border border-royal-light"
        }`}
      >
        {initial}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-bold tracking-tight truncate">
            {client.name}
          </p>
          {client.featured && (
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brand/20 text-brand-bright border border-brand/35 shrink-0">
              Featured
            </span>
          )}
        </div>
        <p
          className={`text-xs ${
            client.featured ? "text-slate-300" : "text-slate-muted"
          }`}
        >
          {client.category}
        </p>
      </div>
    </div>
  );
}

export function ClientsMarqueeSection() {
  const [showGrid, setShowGrid] = useState(false);

  const midpoint = Math.ceil(CLIENT_VENUES.length / 2);
  const firstRow = CLIENT_VENUES.slice(0, midpoint);
  const secondRow = CLIENT_VENUES.slice(midpoint);

  return (
    <section
      id="clients"
      aria-label="Trusted Banquet Clients"
      className="py-12 sm:py-16 border-b border-cool-border bg-surface scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>40+ Premier Venues Onboarded</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
              Trusted by 40+ Leading Banquet Halls &amp; Marquees
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setShowGrid((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas border border-cool-border hover:border-brand text-xs font-bold text-ink hover:text-brand-hover transition-colors cursor-pointer"
            >
              <span>
                {showGrid
                  ? "Show Marquee View"
                  : `View All (${CLIENT_VENUES.length})`}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showGrid ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatedLink href="#contact" tone="brand" showIcon className="text-sm">
              Join our 40+ venue network
            </AnimatedLink>
          </div>
        </Reveal>
      </div>

      <AnimatePresence mode="wait">
        {showGrid ? (
          <motion.div
            key="client-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {CLIENT_VENUES.map((client) => (
                <ClientCard key={client.name} client={client} />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="client-marquee"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-3.5"
          >
            {/* Row 1 */}
            <div className="marquee-wrapper relative w-full overflow-hidden py-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-linear-to-r from-surface to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-linear-to-l from-surface to-transparent z-10"
              />
              <div className="animate-marquee flex gap-3.5">
                {[...firstRow, ...firstRow].map((client, idx) => (
                  <ClientCard key={`r1-${client.name}-${idx}`} client={client} />
                ))}
              </div>
            </div>

            {/* Row 2 (Reverse Direction) */}
            <div className="marquee-wrapper relative w-full overflow-hidden py-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-linear-to-r from-surface to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-linear-to-l from-surface to-transparent z-10"
              />
              <div className="animate-marquee-reverse flex gap-3.5">
                {[...secondRow, ...secondRow].map((client, idx) => (
                  <ClientCard key={`r2-${client.name}-${idx}`} client={client} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
