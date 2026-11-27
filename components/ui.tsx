"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useSyncExternalStore, type ComponentProps, type ReactNode } from "react";

export const SPRING = [0.32, 0.72, 0, 1] as const;
export const EXPO = [0.16, 1, 0.3, 1] as const;

const INTRO_SECONDS = 2.05;

/** Seconds left on the brand intro, so first-load entrance animations start as it lifts. */
function remainingIntro() {
  if (document.documentElement.classList.contains("intro-seen")) return 0;
  return Math.max(0, INTRO_SECONDS - performance.now() / 1000);
}

// Snapshot is cached so React sees a stable value; once the intro is over it is always 0.
let introSnapshot: number | undefined;
function getIntroSnapshot() {
  if (performance.now() / 1000 >= INTRO_SECONDS) return 0;
  introSnapshot ??= remainingIntro();
  return introSnapshot;
}
const noopSubscribe = () => () => {};
const getServerIntroSnapshot = () => null;

/**
 * Entrance delay that waits for the brand intro.
 * Returns `null` on the server and during hydration (so markup is deterministic),
 * then the real delay right after hydration. Gate `animate` on a non-null value.
 */
export function useIntroDelay(): number | null {
  return useSyncExternalStore(noopSubscribe, getIntroSnapshot, getServerIntroSnapshot);
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif uppercase leading-none tracking-[0.26em] ${className}`}>
      Letafé
    </span>
  );
}

export function Eyebrow({
  children,
  className = "",
  tone = "dark",
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] ${
        tone === "dark" ? "text-ink-soft" : "text-white/60"
      } ${className}`}
    >
      <span className={`h-px w-7 ${tone === "dark" ? "bg-ink/30" : "bg-white/40"}`} />
      {children}
    </span>
  );
}

type Variant = "primary" | "secondary" | "light" | "ghost";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-ink text-white shadow-[0_16px_32px_-18px_rgba(36,36,36,0.7)] hover:bg-[#333333] hover:shadow-[0_20px_40px_-18px_rgba(36,36,36,0.65)]",
  secondary: "bg-transparent text-ink ring-1 ring-inset ring-ink/20 hover:bg-white hover:ring-ink/35",
  light: "bg-white text-ink hover:bg-bg",
  ghost: "bg-transparent text-ink-soft hover:text-ink",
};

const BASE =
  "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 text-[14px] font-medium tracking-[0.01em] transition-all duration-500 ease-spring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40";

function Arrow({ icon }: { icon?: ReactNode }) {
  if (!icon) return null;
  return (
    <span className="-mr-1 inline-flex transition-transform duration-500 ease-spring group-hover:translate-x-1">
      {icon}
    </span>
  );
}

export function Button({
  children,
  icon,
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { icon?: ReactNode; variant?: Variant }) {
  return (
    <button {...props} className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      <span>{children}</span>
      <Arrow icon={icon} />
    </button>
  );
}

export function ButtonLink({
  children,
  icon,
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { icon?: ReactNode; variant?: Variant }) {
  return (
    <Link {...props} className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      <span>{children}</span>
      <Arrow icon={icon} />
    </Link>
  );
}

/** Fades content up as it scrolls into view (once). */
export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 24,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  as?: "div" | "li" | "section";
}) {
  const Comp = as === "li" ? motion.li : as === "section" ? motion.section : motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: EXPO, delay }}
    >
      {children}
    </Comp>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.015em] text-balance">
          {title}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 text-[16px] leading-relaxed text-ink-soft md:text-[17px] ${
              center ? "mx-auto max-w-xl" : "max-w-xl"
            }`}
          >
            {text}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}
