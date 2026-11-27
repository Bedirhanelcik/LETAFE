"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CaretDown, Check } from "@phosphor-icons/react";
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { setLocale, useLocale } from "./i18n/LocaleProvider";
import { SPRING } from "./ui";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = LOCALES.find((l) => l.code === locale)!;

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        root.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (code: Locale) => {
    setLocale(code);
    setOpen(false);
  };

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t.common.language}: ${current.name}`}
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-ink/[0.05]"
      >
        {current.label}
        <CaretDown
          size={11}
          weight="bold"
          className={`text-ink-faint transition-transform duration-300 ease-spring ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label={t.common.language}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.22, ease: SPRING }}
            className="absolute right-0 top-full z-[60] mt-2 min-w-[11rem] origin-top-right overflow-hidden rounded-2xl bg-surface p-1.5 shadow-[0_24px_48px_-24px_rgba(36,36,36,0.35)] ring-1 ring-line"
          >
            {LOCALES.map((l) => {
              const active = l.code === locale;
              return (
                <li key={l.code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    lang={l.htmlLang}
                    onClick={() => choose(l.code)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 ${
                      active ? "bg-bg" : "hover:bg-bg"
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="w-6 text-[12px] font-medium tracking-[0.14em] text-ink">{l.label}</span>
                      <span className="text-[13px] text-ink-soft">{l.name}</span>
                    </span>
                    {active && <Check size={13} weight="bold" className="text-ink" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
