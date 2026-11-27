"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, List, X } from "@phosphor-icons/react";
import { useLocale } from "./i18n/LocaleProvider";
import LanguageSwitcher from "./LanguageSwitcher";
import { ButtonLink, EXPO, SPRING, Wordmark, useIntroDelay } from "./ui";

const LINKS = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/analyze", key: "analyze" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const delay = useIntroDelay();
  const { t } = useLocale();

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={delay === null ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EXPO, delay: delay ?? 0 }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled || open
          ? "bg-bg/85 shadow-[0_1px_0_var(--line)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label={t.nav.mainLabel}
        className="mx-auto flex h-[var(--header-h)] w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10"
      >
        <Link href="/" aria-label={t.nav.homeLabel} className="relative z-10 -m-2 p-2">
          <Wordmark className="text-[21px] sm:text-[23px]" />
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`relative py-2 text-[13px] tracking-[0.04em] transition-colors duration-300 ${
                  isActive(l.href) ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {t.nav[l.key]}
                {isActive(l.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-ink"
                    transition={{ duration: 0.5, ease: SPRING }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden md:block">
            <ButtonLink href="/analyze" className="!min-h-10 !px-5 !text-[13px]" icon={<ArrowRight size={14} />}>
              {t.common.analyzeMySkin}
            </ButtonLink>
          </div>
          <LanguageSwitcher className="relative z-10" />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="relative z-10 -mr-2 flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.05] md:hidden"
          >
            {open ? <X size={22} weight="light" /> : <List size={22} weight="light" />}
          </button>
        </div>
      </nav>
    </motion.header>

      {/* Rendered outside the header: its transform/backdrop-filter would otherwise
          become the containing block for this fixed panel and collapse its height. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: SPRING }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col overflow-y-auto bg-bg px-4 pb-8 pt-6 sm:px-6 md:hidden"
          >
            <ul className="flex flex-col border-t border-line">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EXPO, delay: 0.05 + i * 0.06 }}
                  className="border-b border-line"
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className="flex items-center justify-between py-5"
                  >
                    <span className="font-serif text-[40px] leading-none">{t.nav[l.key]}</span>
                    <span
                      className={`size-1.5 rounded-full ${isActive(l.href) ? "bg-ink" : "bg-transparent"}`}
                    />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EXPO, delay: 0.25 }}
              className="mt-auto"
            >
              <ButtonLink
                href="/analyze"
                onClick={() => setOpen(false)}
                className="w-full"
                icon={<ArrowRight size={16} />}
              >
                {t.common.analyzeMySkin}
              </ButtonLink>
              <p className="mt-5 text-center text-[12px] text-ink-faint">{t.common.disclaimerShort}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
