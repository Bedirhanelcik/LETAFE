"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChartBar,
  Gauge,
  Images,
  ScanSmiley,
  UploadSimple,
  UserFocus,
} from "@phosphor-icons/react";
import portrait from "@/public/brand/portrait.png";
import { CONCERN_ORDER } from "../concerns";
import { useLocale } from "../i18n/LocaleProvider";
import { ButtonLink, Container, EXPO, Eyebrow, Reveal, SPRING, SectionHeading } from "../ui";

/* ─── 1. Introduction / trust ─────────────────────────────────────── */

export function Introduction() {
  const { t } = useLocale();
  const c = t.home.intro;
  return (
    <section id="discover" className="scroll-mt-[var(--header-h)] border-t border-line bg-surface py-24 md:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>{c.eyebrow}</Eyebrow>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
              <p className="font-serif text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.12] tracking-[-0.01em] text-balance">
                {c.statementBefore}
                <span className="italic text-accent-deep">{c.statementEmphasis}</span>
                {c.statementAfter}
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-ink-soft">
                {c.text}
              </p>
            </Reveal>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-line md:mt-24 lg:grid-cols-4">
          {c.facts.map((f, i) => (
            <Reveal
              key={f.label}
              delay={i * 0.07}
              className="border-b border-line py-8 pr-4 even:border-l even:pl-5 lg:border-b-0 lg:border-l lg:py-10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-faint">{f.label}</dt>
              <dd className="mt-4 font-serif text-[56px] leading-none md:text-[72px]">{f.value}</dd>
              <dd className="mt-3 text-[14px] leading-snug text-ink-soft">{f.text}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* ─── 2. The analysis experience ──────────────────────────────────── */

const REGIONS = [
  {
    id: "forehead",
    label: "forehead",
    shapes: [<ellipse key="f" cx="668" cy="392" rx="165" ry="62" />],
  },
  {
    id: "under-eye",
    label: "underEye",
    shapes: [
      <ellipse key="l" cx="548" cy="592" rx="74" ry="24" />,
      <ellipse key="r" cx="790" cy="590" rx="74" ry="24" />,
    ],
  },
  {
    id: "cheeks",
    label: "cheeks",
    shapes: [
      <ellipse key="l" cx="518" cy="690" rx="70" ry="78" />,
      <ellipse key="r" cx="826" cy="690" rx="70" ry="78" />,
    ],
  },
  {
    id: "t-zone",
    label: "tZone",
    shapes: [
      <path
        key="t"
        d="M520 362 Q668 330 816 362 L816 430 Q740 446 712 476 L712 690 Q668 716 624 690 L624 476 Q596 446 520 430 Z"
      />,
    ],
  },
] as const;

const FEATURE_ICONS = [Gauge, ChartBar, Images];

export function Experience() {
  const { t } = useLocale();
  const x = t.home.experience;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((i) => (i + 1) % REGIONS.length), 2800);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Illustration */}
          <Reveal className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-[2rem] bg-mist ring-1 ring-line">
              <div className="relative aspect-[4/5] overflow-hidden">
                <div className="absolute left-[-46%] top-[-16%] w-[192%]">
                  <Image
                    src={portrait}
                    alt=""
                    sizes="(min-width: 1024px) 60vw, 190vw"
                    // Same source as the hero portrait: Next's dev LCP check matches by URL,
                    // so a lazy copy here would be misreported as a lazy hero image.
                    loading="eager"
                    fetchPriority="low"
                    className="block h-auto w-full select-none"
                    draggable={false}
                  />
                  <svg viewBox="0 0 1286 1223" className="absolute inset-0 size-full" aria-hidden>
                    <AnimatePresence mode="popLayout">
                      <motion.g
                        key={REGIONS[active].id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: SPRING }}
                        fill="#a6b9c5"
                        fillOpacity="0.38"
                        stroke="#ffffff"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                        vectorEffect="non-scaling-stroke"
                      >
                        {REGIONS[active].shapes}
                      </motion.g>
                    </AnimatePresence>
                  </svg>
                </div>
              </div>

              <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/90 p-2 shadow-[0_20px_40px_-24px_rgba(36,36,36,0.4)] ring-1 ring-ink/[0.06] backdrop-blur sm:inset-x-5 sm:bottom-5">
                <div className="flex items-center justify-between px-2 pb-2 pt-1">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-faint">
                    {x.mapCaption}
                  </span>
                  <ScanSmiley size={16} weight="light" className="text-ink-faint" />
                </div>
                <div className="grid grid-cols-4 gap-1" role="tablist" aria-label={x.regionsLabel}>
                  {REGIONS.map((r, i) => (
                    <button
                      key={r.id}
                      role="tab"
                      aria-selected={i === active}
                      onClick={() => {
                        setAuto(false);
                        setActive(i);
                      }}
                      className={`relative min-h-10 rounded-xl px-1 text-[11.5px] transition-colors duration-300 sm:text-[13px] ${
                        i === active ? "text-white" : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      {i === active && (
                        <motion.span
                          layoutId="region-pill"
                          className="absolute inset-0 rounded-xl bg-ink"
                          transition={{ duration: 0.5, ease: SPRING }}
                        />
                      )}
                      <span className="relative">{x.regions[r.label]}</span>
                    </button>
                  ))}
                </div>
              </figcaption>
            </figure>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={x.eyebrow}
              title={
                <>
                  {x.title} <span className="italic">{x.titleEmphasis}</span>
                </>
              }
              text={x.text}
            />
            <ul className="mt-12 space-y-2">
              {x.features.map((f, i) => {
                const Icon = FEATURE_ICONS[i];
                return (
                <Reveal
                  as="li"
                  key={f.title}
                  delay={0.1 + i * 0.07}
                  className="flex gap-5 border-t border-line py-6"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface ring-1 ring-line">
                    <Icon size={20} weight="light" />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-medium">{f.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{f.text}</p>
                  </div>
                </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ─── 3. Concern grid ─────────────────────────────────────────────── */

export function ConcernGrid() {
  const { t } = useLocale();
  const g = t.home.concerns;
  return (
    <section id="concerns" className="scroll-mt-[var(--header-h)] border-t border-line bg-surface py-24 md:py-32">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={g.eyebrow}
            title={
              <>
                {g.title} <span className="italic">{g.titleEmphasis}</span>
              </>
            }
          />
          <Reveal delay={0.1} className="max-w-sm">
            <p className="text-[15px] leading-relaxed text-ink-soft">
              {g.text}
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {CONCERN_ORDER.map((c, i) => (
            <Reveal as="li" key={c.key} delay={(i % 4) * 0.06}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-bg p-5 ring-1 ring-line transition-all duration-500 ease-spring hover:-translate-y-1 hover:bg-surface hover:shadow-[0_24px_50px_-30px_rgba(36,36,36,0.35)] hover:ring-ink/10 sm:p-6">
                <div className="flex items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-surface ring-1 ring-line transition-colors duration-500 group-hover:bg-accent-wash">
                    <c.icon size={20} weight="light" />
                  </span>
                  <span className="font-serif text-[15px] text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-10 font-serif text-[28px] leading-none sm:mt-14">{t.concerns[c.key].name}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{t.concerns[c.key].description}</p>
                <span className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-spring group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <div className="mt-4 grid gap-6 rounded-[1.5rem] bg-ink p-6 text-white sm:p-8 md:grid-cols-[1fr_auto] md:items-center lg:mt-4">
            <div className="flex items-start gap-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                <Gauge size={20} weight="light" />
              </span>
              <div>
                <h3 className="font-serif text-[28px] leading-none">{g.summaryTitle}</h3>
                <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-white/65">
                  {g.summaryText}
                </p>
              </div>
            </div>
            <ButtonLink href="/analyze" variant="light" icon={<ArrowRight size={15} />}>
              {g.startAnalysis}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ─── 4. Three-step process ───────────────────────────────────────── */

const STEP_ICONS = [UploadSimple, UserFocus, ChartBar];

export function Process() {
  const { t } = useLocale();
  const pr = t.home.process;
  return (
    <section id="process" className="scroll-mt-[var(--header-h)] py-24 md:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow={pr.eyebrow}
          title={
            <>
              {pr.title} <span className="italic">{pr.titleEmphasis}</span>
            </>
          }
          text={pr.text}
        />

        <div className="relative mt-16 md:mt-20">
          <motion.div
            className="absolute left-[16.66%] right-[16.66%] top-[28px] hidden h-px origin-left bg-ink/15 md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.6, ease: EXPO, delay: 0.2 }}
            aria-hidden
          />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {pr.steps.map((s, i) => {
              const Icon = STEP_ICONS[i];
              return (
              <Reveal
                as="li"
                key={s.title}
                delay={0.15 + i * 0.12}
                className="relative flex gap-6 md:flex-col md:items-center md:text-center"
              >
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full bg-bg ring-1 ring-ink/15">
                  <Icon size={22} weight="light" />
                </span>
                <div>
                  <p className="font-serif text-[15px] italic text-ink-faint md:mt-6">{pr.step} {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-serif text-[30px] leading-none">{s.title}</h3>
                  <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink-soft md:mx-auto">{s.text}</p>
                </div>
              </Reveal>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ─── 5. Closing CTA ──────────────────────────────────────────────── */

export function FinalCta() {
  const { t } = useLocale();
  const c = t.home.cta;
  return (
    <section className="pb-24 md:pb-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-white sm:px-12 md:py-24 lg:px-20">
            <svg
              className="pointer-events-none absolute -right-40 top-1/2 h-[720px] w-[720px] -translate-y-1/2 opacity-[0.12] md:-right-24"
              viewBox="0 0 720 720"
              fill="none"
              aria-hidden
            >
              {[120, 190, 260, 330, 359].map((r) => (
                <circle key={r} cx="360" cy="360" r={r} stroke="#ffffff" strokeWidth="1" />
              ))}
              <line x1="0" y1="360" x2="720" y2="360" stroke="#a6b9c5" strokeWidth="1" />
            </svg>

            <div className="relative max-w-2xl">
              <Eyebrow tone="light">{c.eyebrow}</Eyebrow>
              <h2 className="mt-6 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-[1] tracking-[-0.015em]">
                {c.title} <span className="italic text-accent">{c.titleEmphasis}</span>
              </h2>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/65">
                {c.text}
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/analyze" variant="light" icon={<ArrowRight size={16} />}>
                  {t.common.analyzeMySkin}
                </ButtonLink>
                <Link
                  href="/about"
                  className="inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[14px] font-medium text-white/80 ring-1 ring-inset ring-white/20 transition-colors duration-300 hover:bg-white/5 hover:text-white"
                >
                  {c.about}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
