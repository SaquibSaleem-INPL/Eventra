"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

interface AnimatedLinkProps
  extends Omit<ComponentPropsWithoutRef<typeof Link>, "className"> {
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
  tone?: "dark" | "light" | "brand";
}

const TONE_MAP = {
  dark: "text-ink hover:text-brand-hover",
  light: "text-slate-200 hover:text-brand-bright",
  brand: "text-brand-hover hover:text-ink",
};

export function AnimatedLink({
  children,
  className = "",
  showIcon = false,
  tone = "dark",
  ...props
}: AnimatedLinkProps) {
  return (
    <Link
      className={`group bms-link-underline font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand rounded-xs ${TONE_MAP[tone]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {showIcon && (
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </Link>
  );
}
