"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowsClockwise,
  Check,
  Eyeglasses,
  FrameCorners,
  ImageSquare,
  LockSimple,
  SmileyBlank,
  SunDim,
  Trash,
  UploadSimple,
  WarningCircle,
} from "@phosphor-icons/react";
import type { PreparedImage } from "@/lib/image";
import type { Failure, Stage } from "../SkinApp";
import { format, Rich, useLocale } from "../i18n/LocaleProvider";
import { Button, Container, EXPO, Eyebrow, SPRING } from "../ui";

const REQUIREMENT_ICONS = [SmileyBlank, FrameCorners, SunDim, Eyeglasses];

type Props = {
  stage: Stage;
  image: PreparedImage | null;
  failure: Failure | null;
  onSelect: (file: File) => void;
  onAnalyze: () => void;
  onReset: () => void;
};

export default function Studio({ stage, image, failure, onSelect, onAnalyze, onReset }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const openPicker = () => input.current?.click();
  const [agreed, setAgreed] = useState(false);
  const analyzing = stage === "analyzing";
  const panel = useRef<HTMLElement>(null);
  const { t } = useLocale();
  const a = t.analyze;

  // On stacked (phone/tablet) layouts the status panel sits below the photo — bring errors into view.
  useEffect(() => {
    if (stage !== "error" || !window.matchMedia("(max-width: 1023px)").matches) return;
    const t = setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
    return () => clearTimeout(t);
  }, [stage, failure]);

  return (
    <main className="pb-20 pt-[calc(var(--header-h)+2.5rem)] md:pb-28 md:pt-[calc(var(--header-h)+4rem)]">
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic,image/*"
        className="hidden"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onSelect(f);
          e.target.value = "";
        }}
      />

      <Container>
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EXPO }}
          className="max-w-2xl"
        >
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h1 className="mt-6 font-serif text-[clamp(2.8rem,7vw,5rem)] leading-[0.98] tracking-[-0.02em]">
            {a.title} <span className="italic">{a.titleEmphasis}</span>
          </h1>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-ink-soft md:text-[17px]">{a.text}</p>
        </motion.header>

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EXPO, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <PhotoStage
              stage={stage}
              image={image}
              onPick={openPicker}
              onDrop={onSelect}
              onReset={onReset}
            />
          </motion.div>

          <motion.aside
            ref={panel}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EXPO, delay: 0.2 }}
            className="scroll-mt-[calc(var(--header-h)+1rem)] lg:col-span-5"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              {analyzing ? (
                <Panel key="loading">
                  <Analyzing />
                </Panel>
              ) : stage === "error" && failure ? (
                <Panel key="error">
                  <ErrorState
                    failure={failure}
                    canRetry={!!image}
                    agreed={agreed}
                    onAgree={setAgreed}
                    onPick={openPicker}
                    onRetry={onAnalyze}
                  />
                </Panel>
              ) : (
                <Panel key="setup">
                  <Setup
                    hasImage={!!image}
                    agreed={agreed}
                    onAgree={setAgreed}
                    onPick={openPicker}
                    onAnalyze={onAnalyze}
                  />
                </Panel>
              )}
            </AnimatePresence>
          </motion.aside>
        </div>
      </Container>
    </main>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.5, ease: SPRING }}
      className="rounded-[1.75rem] bg-surface p-6 ring-1 ring-line sm:p-8"
    >
      {children}
    </motion.div>
  );
}

/* ─── Setup: requirements + consent + start ───────────────────────── */

function Setup({
  hasImage,
  agreed,
  onAgree,
  onPick,
  onAnalyze,
}: {
  hasImage: boolean;
  agreed: boolean;
  onAgree: (v: boolean) => void;
  onPick: () => void;
  onAnalyze: () => void;
}) {
  const { t } = useLocale();
  const a = t.analyze;
  return (
    <div>
      <h2 className="font-serif text-[30px] leading-none">{a.requirements.title}</h2>
      <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{a.requirements.text}</p>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {a.requirements.items.map((r, i) => {
          const Icon = REQUIREMENT_ICONS[i];
          return (
          <li key={r.title} className="flex gap-4 py-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-bg ring-1 ring-line">
              <Icon size={17} weight="light" />
            </span>
            <div>
              <p className="text-[14.5px] font-medium">{r.title}</p>
              <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-soft">{r.text}</p>
            </div>
          </li>
          );
        })}
      </ul>

      <Consent agreed={agreed} onChange={onAgree} />

      <div className="mt-7 flex flex-col gap-3">
        {hasImage ? (
          <Button onClick={onAnalyze} disabled={!agreed} icon={<ArrowRight size={16} />} className="w-full">
            {a.start}
          </Button>
        ) : (
          <Button onClick={onPick} icon={<UploadSimple size={16} />} className="w-full">
            {a.upload}
          </Button>
        )}
        <p className="text-center text-[12.5px] text-ink-faint">
          {!hasImage ? a.hintNoPhoto : !agreed ? a.hintNoConsent : a.hintReady}
        </p>
      </div>
    </div>
  );
}

function Consent({ agreed, onChange }: { agreed: boolean; onChange: (v: boolean) => void }) {
  const { t } = useLocale();
  return (
    <div className="mt-7">
      <div className="flex gap-3 rounded-2xl bg-bg p-4 text-[13px] leading-relaxed text-ink-soft">
        <LockSimple size={17} weight="light" className="mt-0.5 shrink-0 text-ink" />
        <p>
          <Rich
            text={t.analyze.privacyNote}
            parts={{
              privacyLink: (
                <Link
                  href="/privacy"
                  target="_blank"
                  className="text-ink underline decoration-ink/30 underline-offset-2 transition-colors hover:decoration-ink"
                >
                  {t.analyze.privacyLink}
                </Link>
              ),
            }}
          />
        </p>
      </div>
      <label className="mt-4 flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-ink-soft">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <span
          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md ring-1 transition-colors duration-300 ease-spring peer-focus-visible:ring-2 peer-focus-visible:ring-accent-deep ${
            agreed ? "bg-ink text-white ring-ink" : "bg-surface ring-ink/25"
          }`}
          aria-hidden
        >
          {agreed && <Check size={12} weight="bold" />}
        </span>
        <span className="block text-ink">{t.analyze.consent}</span>
      </label>
    </div>
  );
}

/* ─── Loading ─────────────────────────────────────────────────────── */

function Analyzing() {
  const { t } = useLocale();
  const l = t.analyze.loading;
  const [active, setActive] = useState(0);
  const last = l.steps.length - 1;
  useEffect(() => {
    const timer = setInterval(() => setActive((i) => Math.min(i + 1, last)), 2600);
    return () => clearInterval(timer);
  }, [last]);

  return (
    <div role="status">
      <div className="flex items-center gap-3">
        <span className="relative flex size-2.5">
          <span className="pulse-dot absolute inset-0 rounded-full bg-accent-deep" />
        </span>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-soft">{l.status}</p>
      </div>
      <h2 className="mt-5 font-serif text-[34px] leading-[1.05]">{l.title}</h2>
      <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{l.text}</p>

      <ol className="mt-8 space-y-1">
        {l.steps.map((line, i) => {
          const done = i < active;
          const current = i === active;
          return (
            <motion.li
              key={line}
              animate={{ opacity: done ? 0.55 : current ? 1 : 0.3 }}
              transition={{ duration: 0.6, ease: SPRING }}
              className="flex items-center gap-4 py-2.5"
            >
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full ring-1 transition-colors duration-500 ${
                  done ? "bg-ink text-white ring-ink" : "bg-bg ring-ink/15"
                }`}
              >
                {done ? (
                  <Check size={12} weight="bold" />
                ) : (
                  <span className={`size-1.5 rounded-full bg-ink ${current ? "pulse-dot" : "opacity-30"}`} />
                )}
              </span>
              <span className="text-[15px]">{line}</span>
            </motion.li>
          );
        })}
      </ol>

      <div className="relative mt-8 h-px w-full overflow-hidden bg-mist">
        <span className="shimmer-bar absolute inset-y-0 left-0 w-1/3 bg-ink" />
      </div>
    </div>
  );
}

/* ─── Error ───────────────────────────────────────────────────────── */

function ErrorState({
  failure,
  canRetry,
  agreed,
  onAgree,
  onPick,
  onRetry,
}: {
  failure: Failure;
  canRetry: boolean;
  agreed: boolean;
  onAgree: (v: boolean) => void;
  onPick: () => void;
  onRetry: () => void;
}) {
  const { t } = useLocale();
  const message =
    (failure.code && failure.code in t.errors.engine
      ? t.errors.engine[failure.code as keyof typeof t.errors.engine]
      : null) ?? format(t.errors[failure.key], failure.vars ?? {});
  return (
    <div role="alert">
      <span className="flex size-11 items-center justify-center rounded-full bg-bg ring-1 ring-line">
        <WarningCircle size={20} weight="light" />
      </span>
      <h2 className="mt-5 font-serif text-[30px] leading-[1.05]">{t.analyze.error.title}</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{message}</p>

      {canRetry && <Consent agreed={agreed} onChange={onAgree} />}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
        <Button onClick={onPick} icon={<UploadSimple size={16} />} className="flex-1">
          {t.analyze.error.tryAnother}
        </Button>
        {canRetry && (
          <Button
            variant="secondary"
            onClick={onRetry}
            disabled={!agreed}
            icon={<ArrowsClockwise size={16} />}
            className="flex-1"
          >
            {t.analyze.error.retry}
          </Button>
        )}
      </div>
    </div>
  );
}

/* ─── Photo stage: dropzone / preview / scanning ──────────────────── */

function PhotoStage({
  stage,
  image,
  onPick,
  onDrop,
  onReset,
}: {
  stage: Stage;
  image: PreparedImage | null;
  onPick: () => void;
  onDrop: (file: File) => void;
  onReset: () => void;
}) {
  const [over, setOver] = useState(false);
  const analyzing = stage === "analyzing";
  const { t } = useLocale();
  const st = t.analyze.stage;

  const dragProps = {
    onDragOver: (e: React.DragEvent) => {
      e.preventDefault();
      if (!analyzing) setOver(true);
    },
    onDragLeave: () => setOver(false),
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      setOver(false);
      if (analyzing) return;
      const f = e.dataTransfer.files?.[0];
      if (f) onDrop(f);
    },
  };

  return (
    <div
      {...dragProps}
      className={`relative overflow-hidden rounded-[1.75rem] ring-1 transition-[box-shadow,background-color] duration-500 ease-spring ${
        over ? "bg-accent-wash ring-2 ring-accent-deep" : "bg-surface ring-line"
      }`}
    >
      <div className="relative aspect-[4/5] max-h-[78svh] w-full sm:aspect-[5/5] lg:aspect-[4/5] lg:max-h-[calc(100svh-var(--header-h)-6rem)]">
        <AnimatePresence mode="wait" initial={false}>
          {image ? (
            <motion.div
              key={image.previewUrl}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: SPRING }}
              className="absolute inset-0 bg-ink"
            >
              <motion.img
                src={image.previewUrl}
                alt={st.photoAlt}
                animate={{ scale: analyzing ? 1.02 : 1 }}
                transition={{ duration: 1.4, ease: SPRING }}
                className="absolute inset-0 size-full object-cover"
              />
              <AnimatePresence>{analyzing && <ScanOverlay label={t.analyze.loading.badge} />}</AnimatePresence>
              {!analyzing && (
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/45 to-transparent p-4 pt-16">
                  <button
                    type="button"
                    onClick={onPick}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/90 px-4 text-[13px] font-medium text-ink backdrop-blur transition-colors hover:bg-white"
                  >
                    <ImageSquare size={15} weight="light" />
                    {st.replace}
                  </button>
                  <button
                    type="button"
                    onClick={onReset}
                    aria-label={st.remove}
                    className="flex size-10 items-center justify-center rounded-full bg-white/90 text-ink backdrop-blur transition-colors hover:bg-white"
                  >
                    <Trash size={16} weight="light" />
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.button
              key="dropzone"
              type="button"
              onClick={onPick}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: SPRING }}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-7 p-6 text-center"
            >
              <span className="pointer-events-none absolute inset-4 rounded-[1.25rem] border border-dashed border-ink/15 transition-colors duration-500 group-hover:border-ink/30 sm:inset-5" />
              <FaceGuide active={over} />
              <span>
                <span className="block font-serif text-[30px] leading-none sm:text-[34px]">
                  {over ? st.release : st.drop}
                </span>
                <span className="mt-3 block text-[14px] text-ink-soft">
                  {st.or} <span className="text-ink underline decoration-ink/30 underline-offset-4">{st.browse}</span>
                </span>
                <span className="mt-5 block text-[12px] tracking-[0.04em] text-ink-faint">{st.formats}</span>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ScanOverlay({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: SPRING }}
      className="pointer-events-none absolute inset-0"
      aria-hidden
    >
      <div className="absolute inset-0 bg-gradient-to-b from-ink/10 via-ink/20 to-ink/50" />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <motion.div
        className="absolute inset-x-0 top-0 h-1/4"
        initial={{ y: "-100%" }}
        animate={{ y: ["-100%", "400%"] }}
        transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.4 }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(166,185,197,0.25)] to-[rgba(255,255,255,0.35)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-white shadow-[0_0_20px_3px_rgba(166,185,197,0.8)]" />
      </motion.div>
      {[
        "left-5 top-5 border-l border-t rounded-tl-xl",
        "right-5 top-5 border-r border-t rounded-tr-xl",
        "bottom-5 left-5 border-b border-l rounded-bl-xl",
        "bottom-5 right-5 border-b border-r rounded-br-xl",
      ].map((c) => (
        <span key={c} className={`absolute size-9 border-white/85 ${c}`} />
      ))}
      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-[12px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
          <span className="pulse-dot size-1.5 rounded-full bg-accent" />
          {label}
        </span>
      </div>
    </motion.div>
  );
}

function FaceGuide({ active }: { active: boolean }) {
  return (
    <svg
      width="150"
      height="186"
      viewBox="0 0 150 186"
      fill="none"
      className={`relative transition-all duration-700 ease-spring group-hover:scale-[1.03] ${
        active ? "scale-105 text-accent-deep" : "text-ink/30"
      }`}
      aria-hidden
    >
      <ellipse cx="75" cy="92" rx="54" ry="72" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
      <path d="M53 80c5-4 12-4 17 0M80 80c5-4 12-4 17 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M75 92v17c0 3-3 5-7 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M63 130c8 5 16 5 24 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M8 22V8h14M142 22V8h-14M8 164v14h14M142 164v14h-14" stroke="currentColor" strokeWidth="1" />
      <circle cx="75" cy="92" r="3" fill="currentColor" />
    </svg>
  );
}
