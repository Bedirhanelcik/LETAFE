"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Check } from "@phosphor-icons/react";
import portrait from "@/public/brand/portrait.png";
import { CONCERN_ORDER } from "../concerns";
import { useLocale } from "../i18n/LocaleProvider";
import { ButtonLink, Container, EXPO, Eyebrow, Reveal, SectionHeading } from "../ui";

/* Region markers on the portrait, in the image's own pixel space (1286 × 1223). */
const MARKERS = [
  { key: "forehead", point: [668, 395], leader: "M668 395 L520 330 L262 330", side: "left", top: "27%" },
  { key: "eyes", point: [842, 540], leader: "M842 540 L940 470 L1030 470", side: "right", top: "38.4%" },
  { key: "cheeks", point: [512, 665], leader: "M512 665 L420 720 L262 720", side: "left", top: "58.9%" },
  { key: "jaw", point: [818, 838], leader: "M818 838 L950 880 L1030 880", side: "right", top: "71.95%" },
] as const;

export default function AboutContent() {
  const { t } = useLocale();
  const a = t.about;

  return (
    <main>
      {/* ─── Hero: editorial spread ───────────────────────────────── */}
      <section className="pt-[calc(var(--header-h)+2.5rem)] md:pt-[calc(var(--header-h)+4rem)]">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EXPO }}>
                <Eyebrow>{a.hero.eyebrow}</Eyebrow>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EXPO, delay: 0.08 }}
                className="mt-7 font-serif text-[clamp(3rem,7.4vw,6rem)] leading-[0.95] tracking-[-0.02em] text-balance"
              >
                {a.hero.title} <span className="italic">{a.hero.titleEmphasis}</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EXPO, delay: 0.16 }}
                className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink-soft"
              >
                {a.hero.text}
              </motion.p>

              {/* Typographic index of the eight concerns */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EXPO, delay: 0.24 }}
                className="mt-12 max-w-xl"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-faint">{a.hero.indexTitle}</p>
                <ol className="mt-4 grid grid-cols-2 border-t border-line">
                  {CONCERN_ORDER.map((c, i) => (
                    <li
                      key={c.key}
                      className="flex items-baseline gap-3 border-b border-line py-3 pr-3 even:border-l even:pl-4"
                    >
                      <span className="font-serif text-[13px] italic text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[14.5px] text-ink">{t.concerns[c.key].name}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>

            <motion.figure
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: EXPO, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-[2rem] bg-surface p-4 ring-1 ring-line sm:p-6">
                {/* Measurement ruler */}
                <div className="pointer-events-none absolute bottom-10 left-1.5 top-10 hidden w-3 flex-col justify-between sm:flex" aria-hidden>
                  {Array.from({ length: 21 }, (_, i) => (
                    <span key={i} className={`h-px bg-ink ${i % 5 === 0 ? "w-3 opacity-40" : "w-1.5 opacity-20"}`} />
                  ))}
                </div>

                {/* Arch frame — tall enough that the whole head is always visible */}
                <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-t-full bg-mist">
                  <div className="absolute inset-x-0 bottom-0">
                    <Image
                      src={portrait}
                      alt={a.hero.portraitAlt}
                      sizes="(min-width: 1024px) 520px, 92vw"
                      loading="eager"
                      fetchPriority="high"
                      className="block h-auto w-full select-none"
                      draggable={false}
                    />
                    <svg viewBox="0 0 1286 1223" className="absolute inset-0 size-full" fill="none" aria-hidden>
                      {MARKERS.map((m, i) => (
                        <g key={m.key}>
                          <motion.path
                            d={m.leader}
                            stroke="#242424"
                            strokeOpacity="0.45"
                            strokeWidth="1"
                            vectorEffect="non-scaling-stroke"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1, ease: EXPO, delay: 0.8 + i * 0.12 }}
                          />
                          <motion.circle
                            cx={m.point[0]}
                            cy={m.point[1]}
                            r="7"
                            fill="#ffffff"
                            stroke="#557083"
                            strokeWidth="1.5"
                            vectorEffect="non-scaling-stroke"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.7 + i * 0.12 }}
                          />
                        </g>
                      ))}
                    </svg>
                    {MARKERS.map((m, i) => (
                      <motion.span
                        key={m.key}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: EXPO, delay: 1.1 + i * 0.12 }}
                        className={`absolute flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/90 px-2 py-1 text-[9.5px] text-ink shadow-[0_8px_24px_-12px_rgba(36,36,36,0.35)] ring-1 ring-ink/[0.06] backdrop-blur-sm sm:px-2.5 sm:text-[11.5px] ${
                          m.side === "left" ? "left-[1.5%] sm:left-auto sm:right-[79.6%]" : "right-[1.5%] sm:right-auto sm:left-[80.1%]"
                        }`}
                        style={{ top: m.top }}
                      >
                        <span className="font-serif italic text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                        {a.hero.markers[m.key]}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <figcaption className="mt-4 flex flex-col gap-1 border-t border-line pt-4 text-[12px] sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-medium uppercase tracking-[0.18em] text-ink-soft">{a.hero.figure}</span>
                  <span className="font-serif text-[15px] italic text-ink-faint">{a.hero.figureCaption}</span>
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </Container>
      </section>

      {/* ─── Principles ───────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid border-t border-ink/20 md:grid-cols-3">
            {a.principles.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.08}
                className="border-b border-line py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0"
              >
                <span className="font-serif text-[15px] italic text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-4 font-serif text-[30px] leading-[1.05]">{p.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── How it works ─────────────────────────────────────────── */}
      <section className="border-t border-line bg-surface py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow={a.how.eyebrow}
            title={
              <>
                {a.how.title} <span className="italic">{a.how.titleEmphasis}</span>
              </>
            }
            text={a.how.text}
          />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            {a.how.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.07} className="flex flex-col bg-bg p-7 md:p-8">
                <span className="font-serif text-[54px] leading-none text-silver">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 font-serif text-[28px] leading-none">{s.title}</h3>
                <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ─── What you can learn + why maps matter ─────────────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={a.learn.eyebrow}
                title={
                  <>
                    {a.learn.title} <span className="italic">{a.learn.titleEmphasis}</span>
                  </>
                }
              />
              <ul className="mt-10 space-y-4">
                {a.learn.items.map((l, i) => (
                  <Reveal as="li" key={l} delay={0.08 + i * 0.05} className="flex gap-4 text-[15.5px] leading-relaxed">
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                      <Check size={11} weight="bold" />
                    </span>
                    {l}
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-ink p-8 text-white sm:p-10">
                <svg
                  className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] opacity-[0.14]"
                  viewBox="0 0 420 420"
                  fill="none"
                  aria-hidden
                >
                  {[70, 120, 170, 209].map((r) => (
                    <circle key={r} cx="210" cy="210" r={r} stroke="#ffffff" strokeWidth="1" />
                  ))}
                </svg>
                <h3 className="relative font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.08]">{a.learn.whyTitle}</h3>
                <p className="relative mt-5 text-[15.5px] leading-relaxed text-white/70">{a.learn.whyText}</p>
                <div className="relative mt-10 border-t border-white/15 pt-8">
                  <p className="font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.15]">
                    {a.cta.title} <span className="italic text-accent">{a.cta.titleEmphasis}</span>
                  </p>
                  <ButtonLink href="/analyze" variant="light" className="mt-7" icon={<ArrowRight size={16} />}>
                    {t.common.analyzeMySkin}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </main>
  );
}
