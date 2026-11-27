"use client";

import { createContext, Fragment, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, isLocale, localeInfo, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES, type Dictionary } from "@/lib/i18n/dictionaries";

/* ─── Locale store ───────────────────────────────────────────────────
 * The site always opens in English. A chosen language is kept in session storage, so it
 * survives navigation and reloads within the visit, and a new visit starts in English again.
 * The server snapshot is always the default, so hydration is deterministic.
 */

let current: Locale | null = null;
const listeners = new Set<() => void>();

function readLocale(): Locale {
  if (current) return current;
  try {
    const stored = sessionStorage.getItem(LOCALE_STORAGE_KEY);
    current = isLocale(stored) ? stored : DEFAULT_LOCALE;
  } catch {
    current = DEFAULT_LOCALE;
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const serverLocale = () => DEFAULT_LOCALE;

export function setLocale(next: Locale) {
  current = next;
  try {
    sessionStorage.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    // Storage unavailable (private mode etc.) — the choice still applies for this page view.
  }
  listeners.forEach((l) => l());
}

/* ─── Context ─────────────────────────────────────────────────────── */

type LocaleContextValue = { locale: Locale; t: Dictionary; dateLocale: string };

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  t: DICTIONARIES[DEFAULT_LOCALE],
  dateLocale: localeInfo(DEFAULT_LOCALE).dateLocale,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, serverLocale);
  const value: LocaleContextValue = {
    locale,
    t: DICTIONARIES[locale],
    dateLocale: localeInfo(locale).dateLocale,
  };
  return (
    <LocaleContext.Provider value={value}>
      <DocumentLocale />
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

/* ─── Document metadata (html lang, title, description) ───────────── */

const PAGE_META: Record<string, keyof Dictionary["meta"]> = {
  "/": "home",
  "/about": "about",
  "/analyze": "analyze",
  "/privacy": "privacy",
};

function DocumentLocale() {
  const { locale, t } = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.lang = localeInfo(locale).htmlLang;

    // Reveal content once the stored language is applied (see the inline script in the layout).
    if (locale === readLocale()) root.classList.remove("lang-pending");

    const page = PAGE_META[pathname];
    if (!page) return;
    const meta = t.meta[page];
    const setAttr = (selector: string, value: string) => {
      const el = document.querySelector(selector);
      if (el && el.getAttribute("content") !== value) el.setAttribute("content", value);
    };
    const apply = () => {
      if (document.title !== meta.title) document.title = meta.title;
      setAttr('meta[name="description"]', meta.description);
      setAttr('meta[property="og:title"]', meta.title);
      setAttr('meta[property="og:description"]', meta.description);
    };
    apply();

    // Next.js writes the (English) server metadata into <head> after hydration and on
    // navigation; re-apply the localized values whenever it does. `apply` only writes when a
    // value differs, so this cannot loop.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true });
    return () => observer.disconnect();
  }, [locale, t, pathname]);

  return null;
}

/* ─── Formatting helpers ──────────────────────────────────────────── */

/** Replaces `{name}` tokens with values. */
export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/** Renders a string with `{token}` placeholders replaced by React nodes (links, emphasis…). */
export function Rich({ text, parts }: { text: string; parts: Record<string, ReactNode> }) {
  const pieces = text.split(/(\{\w+\})/g);
  return (
    <>
      {pieces.map((piece, i) => {
        const key = piece.match(/^\{(\w+)\}$/)?.[1];
        return <Fragment key={i}>{key && key in parts ? parts[key] : piece}</Fragment>;
      })}
    </>
  );
}
