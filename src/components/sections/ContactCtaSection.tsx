"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Mail, MessageSquare, PhoneCall } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/site-data";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCtaSection() {
  const [submitted, setSubmitted] = useState(false);
  const [venueName, setVenueName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [hallsCount, setHallsCount] = useState("2-4 Halls");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!venueName.trim() || !contactName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-18 sm:py-24 bg-canvas scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-linear-to-br from-royal via-royal-mid to-royal text-white border border-white/15 p-7 sm:p-10 lg:p-14 shadow-[0_32px_80px_-20px_rgba(8,19,71,0.5)] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand/25 blur-[120px]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Info */}
            <Reveal className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand/20 text-brand-bright border border-brand/35">
                Live Personalized Demo
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Ready to Modernize Your{" "}
                <span className="text-brand-bright">Banquet Operations?</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Book a 20-minute walkthrough tailored to your banquet halls,
                menus, and billing workflow. Go live in 48 hours with full staff
                training.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="bms-link-underline text-sm sm:text-base font-semibold text-white hover:text-brand-bright"
                >
                  <PhoneCall className="w-4.5 h-4.5 text-brand-bright" />
                  <span>Call Direct: {SITE_CONFIG.phone}</span>
                </a>
                <div className="block" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="bms-link-underline text-sm sm:text-base font-semibold text-white hover:text-brand-bright"
                >
                  <Mail className="w-4.5 h-4.5 text-brand-bright" />
                  <span>Email: {SITE_CONFIG.email}</span>
                </a>
                <div className="block" />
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
            </Reveal>

            {/* Right Interactive Demo Form */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-2xl bg-surface text-ink p-6 sm:p-8 border border-cool-border shadow-2xl">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-8 text-center space-y-4"
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-extrabold text-ink">
                      Demo Request Received!
                    </h3>
                    <p className="text-sm text-slate-body max-w-sm mx-auto">
                      Thank you,{" "}
                      <span className="font-semibold text-ink">
                        {contactName}
                      </span>
                      . Our Eventra onboarding specialist will contact{" "}
                      <span className="font-semibold text-ink">{venueName}</span>{" "}
                      ({hallsCount}) shortly at{" "}
                      <span className="font-mono font-semibold text-ink">
                        {phone}
                      </span>
                      .
                    </p>
                    <AnimatedButton
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSubmitted(false);
                        setVenueName("");
                        setContactName("");
                        setPhone("");
                      }}
                    >
                      Submit Another Request
                    </AnimatedButton>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-ink">
                        Schedule Your Free Eventra Demo
                      </h3>
                      <p className="text-xs text-slate-muted mt-0.5">
                        Instant setup preview • No credit card required
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-ink mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="e.g. Tariq Mahmood"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="venue-name"
                          className="block text-xs font-bold text-ink mb-1.5"
                        >
                          Banquet / Marquee Name
                        </label>
                        <input
                          id="venue-name"
                          type="text"
                          required
                          value={venueName}
                          onChange={(e) => setVenueName(e.target.value)}
                          placeholder="e.g. Grand Palace Banquet"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="phone-number"
                          className="block text-xs font-bold text-ink mb-1.5"
                        >
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="phone-number"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+92 300 0000000"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="halls-count"
                          className="block text-xs font-bold text-ink mb-1.5"
                        >
                          Number of Halls / Lawns
                        </label>
                        <select
                          id="halls-count"
                          value={hallsCount}
                          onChange={(e) => setHallsCount(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink focus:outline-none focus:border-brand transition-colors"
                        >
                          <option value="1 Hall">1 Hall</option>
                          <option value="2-4 Halls">2–4 Halls</option>
                          <option value="5+ Halls / Multi-Branch">
                            5+ Halls / Multi-Branch
                          </option>
                        </select>
                      </div>
                    </div>

                    <AnimatedButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      showArrow
                      className="w-full mt-2"
                    >
                      Book Free Live Demo
                    </AnimatedButton>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
