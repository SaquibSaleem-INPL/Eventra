"use client";

import { Building2, Sparkles } from "lucide-react";
import { CLIENT_VENUES } from "@/data/site-data";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedLink } from "@/components/ui/AnimatedLink";

export function ClientsMarqueeSection() {
  const repeatedClients = [...CLIENT_VENUES, ...CLIENT_VENUES];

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
          <AnimatedLink href="#contact" tone="brand" showIcon className="text-sm shrink-0">
            Join our 40+ venue network
          </AnimatedLink>
        </Reveal>
      </div>

      {/* Smooth Infinite Marquee */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-linear-to-r from-surface to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-linear-to-l from-surface to-transparent z-10"
        />

        <div className="animate-marquee flex gap-4">
          {repeatedClients.map((client, index) => (
            <div
              key={`${client.name}-${index}`}
              className={`group flex items-center gap-3.5 px-5 py-3.5 rounded-2xl border transition-all duration-300 shrink-0 ${
                client.featured
                  ? "bg-royal text-white border-brand/50 shadow-md hover:-translate-y-1 hover:shadow-lg"
                  : "bg-canvas text-ink border-cool-border hover:border-brand hover:bg-brand-tint/40 hover:-translate-y-1 shadow-2xs"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                  client.featured
                    ? "bg-brand text-white shadow-sm"
                    : "bg-surface text-brand border border-cool-border"
                }`}
              >
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold tracking-tight">
                    {client.name}
                  </p>
                  {client.featured && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brand/20 text-brand-bright border border-brand/35">
                      Featured
                    </span>
                  )}
                </div>
                <p
                  className={`text-xs ${
                    client.featured ? "text-slate-300" : "text-slate-muted"
                  }`}
                >
                  {client.city} • {client.halls}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
