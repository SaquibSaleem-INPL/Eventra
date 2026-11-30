"use client";

import { motion } from "framer-motion";
import { WORKFLOW_STEPS } from "@/data/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WorkflowSection() {
  return (
    <section id="workflow" className="py-18 sm:py-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Streamlined Operations"
          title="From First Walk-In Inquiry to"
          accentWord="Event-Night Settlement"
          description="Every step of your banquet lifecycle stays connected so nothing gets lost between sales desks, chefs, and cashiers."
        />

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Desktop Connector Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-13 left-[16%] right-[16%] h-0.5 bg-linear-to-r from-brand/20 via-brand to-brand/20 -z-10"
          />

          {WORKFLOW_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group h-full rounded-2xl bg-surface border border-cool-border p-7 shadow-xs hover:shadow-xl hover:border-brand/70 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-13 h-13 rounded-2xl bg-royal text-white font-mono font-bold text-lg flex items-center justify-center border border-royal-light shadow-sm group-hover:scale-105 group-hover:bg-brand group-hover:border-brand-bright transition-all duration-300">
                    {item.step}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-tint border border-brand/20 text-brand-hover">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-ink tracking-tight mb-3 group-hover:text-brand-hover transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-body leading-relaxed">
                  {item.description}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
