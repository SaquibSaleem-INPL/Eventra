"use client";

import { Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  badge: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
}

export function SectionHeading({
  badge,
  title,
  accentWord,
  description,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <Reveal
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : "text-left"} mb-12 md:mb-14`}
    >
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border ${
          isDark
            ? "bg-white/10 text-brand-bright border-white/15"
            : "bg-brand-tint text-brand-hover border-brand/25"
        }`}
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>{badge}</span>
      </div>

      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.15] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {title}{" "}
        {accentWord && (
          <span className={isDark ? "text-brand-bright" : "text-brand"}>
            {accentWord}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-slate-300" : "text-slate-body"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
