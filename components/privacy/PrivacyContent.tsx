"use client";

import type { ReactNode } from "react";
import { LOCALES } from "@/lib/i18n/config";
import { OPERATOR, YOUCAM_PRIVACY_URL } from "@/lib/operator";
import { format, Rich, setLocale, useLocale } from "../i18n/LocaleProvider";

const linkClass = "text-ink underline decoration-ink/30 underline-offset-2 hover:decoration-ink";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

export default function PrivacyContent() {
  const { t, locale } = useLocale();
  const p = t.privacy;

  const parts: Record<string, ReactNode> = {
    operatorName: OPERATOR.name,
    operatorLocation: OPERATOR.location,
    email: (
      <a href={`mailto:${OPERATOR.email}`} className={linkClass}>
        {OPERATOR.email}
      </a>
    ),
    linkedin: <ExternalLink href={OPERATOR.linkedin}>LinkedIn</ExternalLink>,
    youcamPolicy: <ExternalLink href={YOUCAM_PRIVACY_URL}>{p.youcamPolicy}</ExternalLink>,
  };

  return (
    <main className="pb-24 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+5rem)]">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-10">
        <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-ink-soft">
          <span className="h-px w-7 bg-ink/30" />
          {p.eyebrow}
        </span>
        <h1 className="mt-7 font-serif text-[clamp(2.8rem,7vw,5.2rem)] leading-[0.96] tracking-[-0.02em]">{p.title}</h1>
        <p className="mt-7 max-w-xl text-[16px] leading-relaxed text-ink-soft">{p.intro}</p>

        <nav aria-label={t.common.language} className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[12.5px] text-ink-faint">{p.alsoAvailable}</span>
          {LOCALES.filter((l) => l.code !== locale).map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.htmlLang}
              onClick={() => setLocale(l.code)}
              className="inline-flex min-h-10 items-center rounded-full px-5 text-[13px] text-ink ring-1 ring-ink/15 transition-colors hover:bg-surface"
            >
              {l.name}
            </button>
          ))}
        </nav>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2">
          {p.highlights.map((h, i) => (
            <li key={h.title} className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-line">
              <p className="font-serif text-[15px] italic text-ink-faint">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 font-serif text-[26px] leading-none">{h.title}</h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{h.text}</p>
            </li>
          ))}
        </ul>

        <section className="mt-10 rounded-[1.75rem] bg-surface ring-1 ring-line">
          <div className="flex flex-col gap-2 border-b border-line px-6 py-7 sm:flex-row sm:items-end sm:justify-between md:px-10">
            <h2 className="font-serif text-[36px] leading-none">{p.title}</h2>
            <p className="text-[12.5px] text-ink-faint">{format(p.lastUpdated, { date: p.updatedDate })}</p>
          </div>
          <dl className="divide-y divide-line px-6 md:px-10">
            {p.sections.map((s) => (
              <div key={s.title} className="grid gap-2 py-6 md:grid-cols-[220px_1fr] md:gap-10">
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-faint md:pt-1">{s.title}</dt>
                <dd className="text-[15px] leading-relaxed text-ink-soft">
                  <Rich text={s.body} parts={parts} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10 text-[12.5px] leading-relaxed text-ink-faint">{p.footnote}</p>
      </div>
    </main>
  );
}
