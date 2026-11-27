"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "@phosphor-icons/react";
import portrait from "@/public/brand/portrait.png";
import { useLocale } from "../i18n/LocaleProvider";
import { ButtonLink, EXPO, useIntroDelay } from "../ui";
import FaceScan from "./FaceScan";

export default function Hero() {
  // null on the server and during hydration: nothing time-based reaches the initial markup.
  const intro = useIntroDelay();
  const { t } = useLocale();
  const h = t.home.hero;
  const ready = intro !== null;
  const delay = intro ?? 0;
  const show = <T,>(target: T) => (ready ? target : undefined);
  const rise = (s: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: show({ opacity: 1, y: 0 }),
    transition: { duration: 1.1, ease: EXPO, delay: delay + s },
  });

  return (
    <section className="relative overflow-hidden pt-[var(--header-h)]">
      {/* Fine editorial grid lines */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        <div className="mx-auto h-full max-w-7xl border-x border-line" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 px-4 sm:px-6 lg:min-h-[min(calc(100svh-var(--header-h)),900px)] lg:grid-cols-12 lg:px-10">
        {/* Copy */}
        <div className="relative z-10 pb-6 pt-10 sm:pt-14 lg:col-span-5 lg:self-center lg:pb-24 lg:pt-0">
          <motion.p
            {...rise(0.05)}
            className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-ink-soft"
          >
            <span className="relative flex size-2">
              <span className="pulse-dot absolute inset-0 rounded-full bg-accent" />
            </span>
            {h.eyebrow}
          </motion.p>

          <h1 className="mt-7 font-serif text-[clamp(3.3rem,12.5vw,4.6rem)] leading-[0.94] tracking-[-0.02em] sm:text-[clamp(4rem,9vw,5.6rem)] lg:text-[clamp(4.2rem,6.2vw,6.4rem)]">
            <motion.span {...rise(0.12)} className="block">
              {h.titleLine1}
            </motion.span>
            <motion.span {...rise(0.2)} className="block italic text-ink/85">
              {h.titleLine2}
            </motion.span>
          </h1>

          <motion.p
            {...rise(0.3)}
            className="mt-7 max-w-[26rem] text-[16px] leading-relaxed text-ink-soft sm:text-[17px]"
          >
            {h.text}
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/analyze" icon={<ArrowRight size={16} />}>
              {t.common.analyzeMySkin}
            </ButtonLink>
            <ButtonLink href="#discover" variant="secondary" icon={<ArrowDown size={15} />}>
              {h.secondaryCta}
            </ButtonLink>
          </motion.div>

          <motion.dl
            {...rise(0.5)}
            className="mt-12 hidden max-w-md grid-cols-3 gap-6 border-t border-line pt-6 sm:grid"
          >
            {h.stats.map(({ value, label }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-serif text-[30px] leading-none">{value}</dd>
                <dd className="mt-2 text-[12px] text-ink-faint">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait stage */}
        <div className="relative lg:col-span-7 lg:self-end">
          <div className="relative mx-auto w-full max-w-[560px] sm:max-w-[640px] lg:ml-auto lg:mr-0 lg:max-w-[min(760px,calc((100svh-var(--header-h)-1.5rem)*1.05))]">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={show({ opacity: 1, scale: 1 })}
            transition={{ duration: 1.6, ease: EXPO, delay: delay + 0.05 }}
            className="absolute inset-x-[10%] bottom-0 top-[6%] origin-bottom rounded-t-full bg-mist"
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={show({ opacity: 1 })}
            transition={{ duration: 2, ease: EXPO, delay: delay + 0.4 }}
            className="absolute left-[52%] top-[50%] aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-silver/50"
            aria-hidden
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: 1.5, ease: EXPO, delay: delay + 0.15 }}
            className="relative"
          >
            <Image
              src={portrait}
              alt={h.portraitAlt}
              sizes="(min-width: 1280px) 760px, (min-width: 1024px) 58vw, (min-width: 640px) 640px, 100vw"
              loading="eager"
              fetchPriority="high"
              className="relative block h-auto w-full select-none"
              draggable={false}
            />
            <FaceScan delay={ready ? delay + 0.6 : null} />
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
