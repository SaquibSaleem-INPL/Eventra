"use client";

import { Mail, MessageSquare, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-data";
import { Reveal } from "@/components/ui/Reveal";
import { SoftwareInquiryForm } from "@/components/ui/SoftwareInquiryForm";

export function ContactCtaSection() {
  return (
    <section id="contact" className="py-18 sm:py-24 bg-canvas scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-linear-to-br from-royal via-royal-mid to-royal text-white border border-white/15 p-7 sm:p-10 lg:p-14 shadow-[0_32px_80px_-20px_rgba(8,19,71,0.5)] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand/25 blur-[120px]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Info */}
            <Reveal className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand/20 text-brand-bright border border-brand/35">
                Banquet Software Onboarding
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Get{" "}
                <span className="text-brand-bright">Eventra Software</span>{" "}
                for Your Banquet Business
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Schedule a personalized software walkthrough tailored to your
                halls, catering menus, and accounts workflow. Go live in 48
                hours with full staff training.
              </p>

              <div className="space-y-3 pt-2">
                <div>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="bms-link-underline text-sm sm:text-base font-semibold text-white hover:text-brand-bright"
                  >
                    <PhoneCall className="w-4.5 h-4.5 text-brand-bright" />
                    <span>Software Sales: {SITE_CONFIG.phone}</span>
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="bms-link-underline text-sm sm:text-base font-semibold text-white hover:text-brand-bright"
                  >
                    <Mail className="w-4.5 h-4.5 text-brand-bright" />
                    <span>Email: {SITE_CONFIG.email}</span>
                  </a>
                </div>
                <div>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bms-link-underline text-sm sm:text-base font-semibold text-white hover:text-brand-bright"
                  >
                    <MessageSquare className="w-4.5 h-4.5 text-brand-bright" />
                    <span>Chat on WhatsApp Sales Desk</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right Software Inquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-2xl bg-surface text-ink p-6 sm:p-8 border border-cool-border shadow-2xl">
                <SoftwareInquiryForm idPrefix="contact" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
