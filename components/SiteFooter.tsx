"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import kaloriciLogo from "@/public/kalorici.png";
import { useLocale } from "./i18n/LocaleProvider";

const KALORICI_URL = "https://kalorici.com/";

/** Promotional card for KALORİCİ, a sister product. */
function KaloriciPromo() {
  const { t } = useLocale();
  const p = t.footer.promo;
  return (
    <aside
      aria-labelledby="kalorici-promo-title"
      className="mt-14 flex flex-col gap-6 rounded-[1.5rem] bg-surface p-6 ring-1 ring-line sm:p-7 md:flex-row md:items-center md:gap-8"
    >
      <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-line">
        <Image src={kaloriciLogo} alt={p.logoAlt} sizes="64px" className="size-full object-contain" />
      </div>
      <div className="min-w-0 flex-1">
        <h2 id="kalorici-promo-title" className="font-serif text-[26px] leading-[1.1] sm:text-[28px]">
          {p.title}
        </h2>
        <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-ink-soft">{p.text}</p>
      </div>
      <a
        href={KALORICI_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[13.5px] font-medium text-ink ring-1 ring-inset ring-ink/20 transition-all duration-500 ease-spring hover:bg-ink hover:text-white md:self-center"
      >
        {p.cta}
        <ArrowUpRight
          size={15}
          className="transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
        <span className="sr-only">{p.newTab}</span>
      </a>
    </aside>
  );
}

export default function SiteFooter() {
  const { t } = useLocale();
  const f = t.footer;
  const columns = [
    {
      title: f.product,
      links: [
        { href: "/analyze", label: t.common.analyzeMySkin },
        { href: "/#concerns", label: f.whatWeAnalyze },
        { href: "/#process", label: f.howItWorks },
      ],
    },
    {
      title: f.company,
      links: [
        { href: "/about", label: f.aboutLetafe },
        { href: "/privacy", label: f.privacyNotice },
      ],
    },
  ];

  return (
    <footer className="relative z-10 mt-auto border-t border-line bg-bg">
      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-16 sm:px-6 md:pt-20 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href="/" aria-label={t.nav.homeLabel} className="inline-block">
              <span className="font-serif text-[34px] uppercase leading-none tracking-[0.26em]">Letafé</span>
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-soft">{f.tagline}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            {columns.map((col) => (
              <div key={col.title} className="min-w-[10rem]">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-faint">{col.title}</p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[14px] text-ink-soft transition-colors duration-300 hover:text-ink"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <KaloriciPromo />

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 text-[12px] leading-relaxed text-ink-faint md:flex-row md:items-center md:justify-between">
          <p>{f.rights}</p>
          <p className="max-w-xl md:text-right">{f.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
