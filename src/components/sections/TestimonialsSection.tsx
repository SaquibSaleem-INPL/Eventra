"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function TestimonialsSection() {
  return (
    <section className="py-18 sm:py-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Customer Stories"
          title="Trusted by"
          accentWord="40+ Premier Event Venues"
          description="Hear how banquet directors and operations managers transformed peak-season bookings and financial transparency."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <Reveal key={item.venue} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group h-full flex flex-col justify-between rounded-2xl bg-surface border border-cool-border p-7 shadow-xs hover:shadow-xl hover:border-brand/70 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-1 text-brand">
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-brand text-brand"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-brand/40 group-hover:text-brand transition-colors" />
                  </div>

                  <p className="text-sm sm:text-base text-slate-body leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-cool-border flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-ink">{item.author}</p>
                    <p className="text-xs text-slate-muted">{item.role}</p>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-tint text-brand-hover border border-brand/20">
                    {item.venue}
                  </span>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
