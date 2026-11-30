"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site-data";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { AnimatedLink } from "@/components/ui/AnimatedLink";

export function Footer() {
  return (
    <footer className="bg-royal text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              href="#overview"
              className="group inline-flex items-center gap-3"
            >
              <motion.div
                whileHover={{ scale: 1.04 }}
                className="relative w-36 h-12 rounded-lg overflow-hidden bg-royal border border-white/10 shrink-0"
              >
                <Image
                  src={SITE_CONFIG.logoSrc}
                  alt={`${SITE_CONFIG.name} — ${SITE_CONFIG.productTitle} Logo`}
                  fill
                  sizes="144px"
                  className="object-cover object-center scale-[1.24]"
                />
              </motion.div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-brand-bright group-hover:bg-brand group-hover:text-white transition-colors">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {SITE_CONFIG.fullTitle} is built exclusively for banquet halls,
              luxury marquees, and event venues — powering seamless bookings,
              per-head catering, and automated accounts for 40+ venues.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <AnimatedButton href="#contact" variant="primary" size="sm" showArrow>
                Schedule Free Demo
              </AnimatedButton>
              <AnimatedButton href="#showcase" variant="outline-light" size="sm">
                View Software
              </AnimatedButton>
            </div>
          </div>

          {/* Quick Page Section Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-bright">
              Page Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href} tone="light" showIcon>
                    {item.label}
                  </AnimatedLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-bright">
              Direct Contact &amp; Support
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="bms-link-underline text-slate-200 hover:text-brand-bright"
                >
                  <Mail className="w-4 h-4 text-brand-bright shrink-0" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="bms-link-underline text-slate-200 hover:text-brand-bright"
                >
                  <Phone className="w-4 h-4 text-brand-bright shrink-0" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-brand-bright shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.fullTitle}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <AnimatedLink href="#features" tone="light" className="text-xs">
              Modules
            </AnimatedLink>
            <AnimatedLink href="#cta-banner" tone="light" className="text-xs">
              Interactive Demo
            </AnimatedLink>
            <AnimatedLink href="#contact" tone="light" className="text-xs">
              Request Demo
            </AnimatedLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
