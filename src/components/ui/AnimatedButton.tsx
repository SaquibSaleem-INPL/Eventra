"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant =
  | "primary"
  | "dark"
  | "outline"
  | "white"
  | "ghost-light"
  | "outline-light";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">;

type ActionButtonProps = BaseProps & {
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "className">;

export type AnimatedButtonProps = LinkButtonProps | ActionButtonProps;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-brand text-white font-semibold shadow-[0_10px_28px_-6px_rgba(255,107,0,0.55)] hover:bg-brand-hover hover:shadow-[0_14px_34px_-6px_rgba(255,107,0,0.7)] border border-brand-bright/40",
  dark: "bg-royal text-white font-semibold shadow-[0_10px_26px_-8px_rgba(8,19,71,0.45)] hover:bg-royal-mid hover:shadow-[0_14px_32px_-8px_rgba(8,19,71,0.6)] border border-white/10",
  outline:
    "bg-surface text-ink font-semibold border border-cool-border hover:border-brand hover:bg-brand-tint/60 hover:text-brand-hover shadow-xs",
  white:
    "bg-white text-royal font-bold border border-white shadow-[0_10px_28px_-6px_rgba(255,255,255,0.35)] hover:bg-brand-tint hover:text-brand-hover hover:border-brand-bright hover:shadow-[0_14px_34px_-6px_rgba(255,107,0,0.45)]",
  "ghost-light":
    "bg-white/10 text-white font-semibold border border-white/20 hover:bg-white/20 hover:border-brand-bright/70 backdrop-blur-xs",
  "outline-light":
    "bg-transparent text-white font-semibold border border-white/30 hover:border-brand-bright hover:bg-brand/15",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "px-4 py-2 text-sm rounded-xl gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-7 py-3.5 text-base rounded-xl gap-2.5",
};

export function AnimatedButton(props: AnimatedButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    showArrow = false,
    className = "",
    ...rest
  } = props;

  const baseClasses = `group bms-btn-shine relative inline-flex items-center justify-center whitespace-nowrap tracking-tight transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2">
      {children}
      {showArrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
      )}
    </span>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<
      LinkButtonProps,
      keyof BaseProps
    >;
    return (
      <motion.div
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.975 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className="inline-flex"
      >
        <Link href={href} className={baseClasses} {...linkRest}>
          {content}
        </Link>
      </motion.div>
    );
  }

  const buttonRest = rest as Omit<ActionButtonProps, keyof BaseProps>;
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.975 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={baseClasses}
      {...(buttonRest as ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {content}
    </motion.button>
  );
}
