"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, PhoneCall, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site-data";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function Navbar() {
  const { openFormPopup, openContactPopup } = useDemoModal();
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-royal/95 backdrop-blur-lg border-b border-white/12 shadow-[0_12px_36px_-12px_rgba(8,19,71,0.55)]"
          : "bg-royal border-b border-white/8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-19 flex items-center justify-between gap-3">
        {/* Brand Logo + Eventra Wordmark */}
        <Link
          href="#overview"
          onClick={() => handleLinkClick("#overview")}
          className="group inline-flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand rounded-xl"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
            className="relative w-32 sm:w-36 h-11 rounded-lg overflow-hidden bg-royal border border-white/10 shrink-0"
          >
            <Image
              src={SITE_CONFIG.logoSrc}
              alt={`${SITE_CONFIG.name} — ${SITE_CONFIG.productTitle} Logo`}
              fill
              preload
              loading="eager"
              sizes="144px"
              className="object-cover object-center scale-[1.08]"
            />
          </motion.div>

          <span className="hidden sm:inline-flex lg:hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold tracking-wide text-brand-bright group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors duration-200 whitespace-nowrap">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-white/8 border border-white/12 rounded-full px-1.5 xl:px-2 py-1.5 backdrop-blur-sm"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                className={`group relative whitespace-nowrap px-2.5 xl:px-3.5 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-brand rounded-full -z-0 shadow-[0_4px_14px_rgba(255,107,0,0.45)]"
                  />
                )}
                <span className="relative z-10 inline-block transition-transform duration-200 group-hover:-translate-y-0.5">
                  {item.label}
                </span>
                {!isActive && (
                  <span className="pointer-events-none absolute left-2.5 right-2.5 xl:left-3.5 xl:right-3.5 bottom-1 h-[2px] bg-brand-bright scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5 lg:gap-3 shrink-0">
          <a
            href={SITE_CONFIG.phoneHref}
            className="bms-link-underline text-xs xl:text-sm font-semibold text-slate-200 hover:text-brand-bright px-1 py-1 whitespace-nowrap"
          >
            <PhoneCall className="w-4 h-4 text-brand-bright shrink-0" />
            <span>Sales</span>
          </a>

          <AnimatedButton
            type="button"
            variant="ghost-light"
            size="sm"
            onClick={openContactPopup}
          >
            Contact Now
          </AnimatedButton>

          <AnimatedButton
            type="button"
            variant="primary"
            size="sm"
            showArrow
            onClick={openFormPopup}
            className="ring-2 ring-brand-bright/35"
          >
            Request a Demo
          </AnimatedButton>
        </div>

        {/* Mobile Menu Trigger */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-white hover:border-brand hover:bg-brand/20 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </motion.button>
      </div>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-royal-mid/98 backdrop-blur-lg"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeHash === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => handleLinkClick(item.href)}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-brand text-white shadow-sm"
                          : "text-slate-200 hover:bg-white/10 hover:text-white hover:translate-x-1"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-brand-bright">→</span>
                    </Link>
                  </motion.div>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="bms-link-underline text-sm font-semibold text-slate-200 hover:text-brand-bright py-2"
                >
                  <PhoneCall className="w-4 h-4 text-brand-bright" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <div className="flex items-center gap-2">
                  <AnimatedButton
                    type="button"
                    variant="ghost-light"
                    size="sm"
                    onClick={() => {
                      setMobileOpen(false);
                      openContactPopup();
                    }}
                  >
                    Contact Now
                  </AnimatedButton>
                  <AnimatedButton
                    type="button"
                    variant="primary"
                    size="sm"
                    showArrow
                    onClick={() => {
                      setMobileOpen(false);
                      openFormPopup();
                    }}
                  >
                    Request a Demo
                  </AnimatedButton>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
