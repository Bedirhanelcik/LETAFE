"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowCounterClockwise, Info, ShareNetwork } from "@phosphor-icons/react";
import type { PreparedImage } from "@/lib/image";
import { defaultSelection, parseOutput, type Concern, type Region, type TaskResponse } from "@/lib/skin";
import { CONCERN_ORDER, concernDescription, concernIcon, concernKey, concernName, regionName } from "../concerns";
import { format, useLocale } from "../i18n/LocaleProvider";
import ShareDialog from "../share/ShareDialog";
import type { ShareConcern } from "../share/shareImage";
import { Button, Container, EXPO, Eyebrow, SPRING } from "../ui";

type View = "original" | "heatmap" | "mask";
type Selection = { type: string; region: string | null };

const VIEWS: View[] = ["original", "heatmap", "mask"];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EXPO, delay },
});

export default function Results({
  image,
  response,
  elapsed,
  onReset,
}: {
  image: PreparedImage;
  response: TaskResponse;
  elapsed: number | null;
  onReset: () => void;
}) {
  const { concerns, overall, skinAge } = useMemo(
    () => parseOutput(response.data?.results?.output ?? []),
    [response],
  );

  const { t, dateLocale } = useLocale();
  const r = t.results;
  const [view, setView] = useState<View>("heatmap");
  const [selected, setSelected] = useState<Selection | null>(() => defaultSelection(concerns));
  const [analyzedAt] = useState(() => new Date());
  const date = analyzedAt.toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" });
  const [shareOpen, setShareOpen] = useState(false);

  // Share data: only real API values (primary ui_score per concern), in a stable display order.
  const shareConcerns: ShareConcern[] = useMemo(() => {
    const rank = (type: string) => {
      const i = CONCERN_ORDER.findIndex((c) => c.key === concernKey(type));
      return i === -1 ? CONCERN_ORDER.length : i;
    };
    return [...concerns]
      .sort((a, b) => rank(a.type) - rank(b.type))
      .map((c) => ({ type: c.type, name: concernName(t, c.type), score: c.primary.uiScore }));
  }, [concerns, t]);
  const canShare = overall !== undefined || skinAge !== undefined || concerns.length > 0;

  const current = useMemo(() => {
    if (!selected) return null;
    const concern = concerns.find((c) => c.type === selected.type);
    if (!concern) return null;
    const region =
      [concern.primary, ...concern.regions].find((r) => r.region === selected.region) ??
      concern.primary;
    return { concern, region };
  }, [concerns, selected]);

  useEffect(() => {
    for (const c of concerns)
      for (const r of [c.primary, ...c.regions]) if (r.maskUrl) new Image().src = r.maskUrl;
  }, [concerns]);

  const viewerRef = useRef<HTMLDivElement>(null);

  const select = (s: Selection) => {
    setSelected(s);
    if (view === "original") setView("heatmap");
  };

  // On stacked layouts the list sits below the photo: bring the photo back so the change is visible.
  const selectFromList = (s: Selection) => {
    select(s);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      viewerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="pb-20 pt-[calc(var(--header-h)+2.5rem)] md:pb-28 md:pt-[calc(var(--header-h)+3.5rem)]">
      <Container>
        {/* Header */}
        <motion.header {...rise(0)} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{r.eyebrow}</Eyebrow>
            <h1 className="mt-6 font-serif text-[clamp(2.8rem,7vw,5rem)] leading-[0.98] tracking-[-0.02em]">
              {r.title} <span className="italic">{r.titleEmphasis}</span>
            </h1>
            <p className="mt-4 text-[14px] text-ink-faint">
              {date}
              {elapsed !== null && <> · {format(r.completedIn, { seconds: Math.round(elapsed) })}</>}
              {concerns.length > 0 && <> · {format(r.concernsAnalyzed, { count: concerns.length })}</>}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            {canShare && (
              <Button onClick={() => setShareOpen(true)} icon={<ShareNetwork size={15} />}>
                {t.share.button}
              </Button>
            )}
            <Button variant="secondary" onClick={onReset} icon={<ArrowCounterClockwise size={15} />}>
              {r.newAnalysis}
            </Button>
          </div>
        </motion.header>

        {concerns.length === 0 && overall === undefined && skinAge === undefined ? (
          <motion.div {...rise(0.1)} className="mt-12 rounded-[1.75rem] bg-surface p-8 ring-1 ring-line md:p-12">
            <h2 className="font-serif text-[30px] leading-none">{r.emptyTitle}</h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft">{r.emptyText}</p>
            <Button className="mt-8" onClick={onReset} icon={<ArrowCounterClockwise size={15} />}>
              {r.tryAgain}
            </Button>
          </motion.div>
        ) : (
          <>
            <Summary overall={overall} skinAge={skinAge} concerns={concerns} />

            <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-8">
              <motion.div {...rise(0.2)} className="lg:col-span-7">
                <div
                  ref={viewerRef}
                  className="scroll-mt-[calc(var(--header-h)+1rem)] lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]"
                >
                  <Viewer
                    base={image.previewUrl}
                    width={image.width}
                    height={image.height}
                    view={view}
                    setView={setView}
                    maskUrl={current?.region.maskUrl}
                    caption={
                      current
                        ? `${concernName(t, current.concern.type)} · ${regionName(t, current.region.region)}`
                        : undefined
                    }
                  />
                  <ConcernStrip concerns={concerns} selected={selected} onSelect={select} />
                </div>
              </motion.div>

              <motion.div {...rise(0.3)} className="lg:col-span-5">
                <ConcernList concerns={concerns} selected={selected} onSelect={selectFromList} />
              </motion.div>
            </div>

            {canShare && <ShareSection onOpen={() => setShareOpen(true)} />}
          </>
        )}

        <motion.p
          {...rise(0.4)}
          className="mt-10 flex max-w-3xl gap-3 text-[12.5px] leading-relaxed text-ink-faint"
        >
          <Info size={16} weight="light" className="mt-0.5 shrink-0" />
          {r.disclaimer}
        </motion.p>
      </Container>

      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        overall={overall}
        skinAge={skinAge}
        concerns={shareConcerns}
      />
    </main>
  );
}

/* ─── Share section ───────────────────────────────────────────────── */

function ShareSection({ onOpen }: { onOpen: () => void }) {
  const { t } = useLocale();
  const sh = t.share;
  return (
    <motion.section
      {...rise(0.35)}
      aria-labelledby="share-section-title"
      className="relative mt-6 overflow-hidden rounded-[1.75rem] bg-ink px-6 py-10 text-white sm:px-10 lg:mt-8 lg:px-14 lg:py-12"
    >
      <svg
        className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 opacity-[0.12]"
        viewBox="0 0 520 520"
        fill="none"
        aria-hidden
      >
        {[90, 150, 210, 259].map((radius) => (
          <circle key={radius} cx="260" cy="260" r={radius} stroke="#ffffff" strokeWidth="1" />
        ))}
        <line x1="0" y1="260" x2="520" y2="260" stroke="#a6b9c5" strokeWidth="1" />
      </svg>
      <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <Eyebrow tone="light">{sh.sectionEyebrow}</Eyebrow>
          <h2 id="share-section-title" className="mt-5 font-serif text-[clamp(2.1rem,4.4vw,3.2rem)] leading-[1.02]">
            {sh.sectionTitle}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/65">{sh.sectionText}</p>
        </div>
        <Button variant="light" onClick={onOpen} icon={<ShareNetwork size={16} />} className="shrink-0">
          {sh.button}
        </Button>
      </div>
    </motion.section>
  );
}

/* ─── Summary ─────────────────────────────────────────────────────── */

function Summary({
  overall,
  skinAge,
  concerns,
}: {
  overall?: number;
  skinAge?: number;
  concerns: Concern[];
}) {
  const { t } = useLocale();
  const r = t.results;
  const ranked = [...concerns].sort((a, b) => b.primary.uiScore - a.primary.uiScore);
  const highest = ranked[0];
  const lowest = ranked.length > 1 ? ranked[ranked.length - 1] : undefined;

  const cards = [
    overall !== undefined && (
      <div key="overall" className="flex items-center gap-6 rounded-[1.75rem] bg-ink p-6 text-white sm:p-7">
        <ScoreRing value={overall} />
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">{r.overall}</p>
          <p className="mt-3 font-serif text-[56px] leading-none">
            {Math.round(overall)}
            <span className="ml-1.5 text-[20px] text-white/40">/100</span>
          </p>
        </div>
      </div>
    ),
    skinAge !== undefined && (
      <div key="age" className="flex flex-col justify-between rounded-[1.75rem] bg-surface p-6 ring-1 ring-line sm:p-7">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-faint">{r.skinAge}</p>
        <p className="mt-4 font-serif text-[64px] leading-none">
          {skinAge}
          <span className="ml-2 text-[18px] text-ink-faint">{r.years}</span>
        </p>
        <p className="mt-3 text-[13px] text-ink-soft">{r.skinAgeNote}</p>
      </div>
    ),
    highest && (
      <div key="glance" className="flex flex-col rounded-[1.75rem] bg-surface p-6 ring-1 ring-line sm:p-7">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-faint">{r.glance}</p>
        <dl className="mt-4 space-y-4">
          <GlanceRow label={r.highest} concern={highest} />
          {lowest && <GlanceRow label={r.lowest} concern={lowest} />}
        </dl>
      </div>
    ),
  ].filter(Boolean);

  return (
    <motion.div
      {...rise(0.1)}
      className={`mt-10 grid gap-4 md:mt-12 ${
        cards.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : cards.length === 2 ? "md:grid-cols-2" : ""
      }`}
    >
      {cards}
    </motion.div>
  );
}

function GlanceRow({ label, concern }: { label: string; concern: Concern }) {
  const { t } = useLocale();
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3 last:border-b-0 last:pb-0">
      <div>
        <dt className="text-[12px] text-ink-faint">{label}</dt>
        <dd className="mt-1 font-serif text-[24px] leading-none">{concernName(t, concern.type)}</dd>
      </div>
      <dd className="font-serif text-[28px] tabular-nums leading-none">{concern.primary.uiScore}</dd>
    </div>
  );
}

function ScoreRing({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, value)) / 100;
  return (
    <svg viewBox="0 0 120 120" className="size-[92px] shrink-0 -rotate-90 sm:size-[104px]" aria-hidden>
      <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.12)" strokeWidth="5" fill="none" />
      <motion.circle
        cx="60"
        cy="60"
        r="52"
        stroke="#a6b9c5"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: pct }}
        transition={{ duration: 1.6, ease: EXPO, delay: 0.4 }}
      />
    </svg>
  );
}

/* ─── Viewer ──────────────────────────────────────────────────────── */

function Viewer({
  base,
  width,
  height,
  view,
  setView,
  maskUrl,
  caption,
}: {
  base: string;
  width: number;
  height: number;
  view: View;
  setView: (v: View) => void;
  maskUrl?: string;
  caption?: string;
}) {
  const showMask = view !== "original" && maskUrl;
  const { t } = useLocale();
  const r = t.results;
  return (
    <div
      className="mx-auto overflow-hidden rounded-[1.75rem] bg-ink ring-1 ring-line lg:max-w-[calc((100svh-var(--header-h)-3rem)*var(--ar))]"
      style={{ "--ar": width / height } as React.CSSProperties}
    >
      <div className="relative w-full" style={{ aspectRatio: `${width} / ${height}` }}>
        <motion.img
          src={base}
          alt={r.photoAlt}
          animate={{ opacity: view === "mask" ? 0.12 : 1 }}
          transition={{ duration: 0.7, ease: SPRING }}
          className="absolute inset-0 size-full object-cover"
        />
        <AnimatePresence>
          {showMask && (
            <motion.img
              key={maskUrl}
              src={maskUrl}
              alt=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: SPRING }}
              className="absolute inset-0 size-full object-cover"
            />
          )}
        </AnimatePresence>

        <div
          role="tablist"
          aria-label={r.viewLabel}
          className="absolute left-3 top-3 flex rounded-full bg-black/45 p-1 ring-1 ring-white/10 backdrop-blur-md sm:left-4 sm:top-4"
        >
          {VIEWS.map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`relative min-h-9 rounded-full px-3.5 text-[13px] transition-colors duration-300 sm:px-4 ${
                view === v ? "text-ink" : "text-white/80 hover:text-white"
              }`}
            >
              {view === v && (
                <motion.span
                  layoutId="view-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ duration: 0.5, ease: SPRING }}
                />
              )}
              <span className="relative">{r.views[v]}</span>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {view !== "original" && caption && (
            <motion.div
              key={caption}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.5, ease: SPRING }}
              className="absolute bottom-3 left-3 right-3 flex sm:bottom-4 sm:left-4 sm:right-4"
            >
              <span className="rounded-full bg-black/50 px-4 py-2 font-serif text-[17px] leading-none text-white backdrop-blur-md sm:text-[19px]">
                {caption}
              </span>
            </motion.div>
          )}
          {view !== "original" && !maskUrl && (
            <motion.p
              key="no-mask"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-x-0 top-1/2 mx-auto w-fit -translate-y-1/2 rounded-full bg-black/50 px-4 py-2 text-[13px] text-white backdrop-blur-md"
            >
              {r.noMap}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Quick concern switcher under the photo — mainly for phones and tablets. */
function ConcernStrip({
  concerns,
  selected,
  onSelect,
}: {
  concerns: Concern[];
  selected: Selection | null;
  onSelect: (s: Selection) => void;
}) {
  const list = useRef<HTMLUListElement>(null);
  const { t } = useLocale();

  // Keep the selected chip in view within the horizontal strip (without moving the page).
  useEffect(() => {
    const ul = list.current;
    const chip = ul?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!ul || !chip) return;
    const li = chip.parentElement as HTMLElement;
    ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2, behavior: "smooth" });
  }, [selected?.type]);

  return (
    <div className="-mx-4 mt-4 sm:-mx-6 lg:hidden">
      <ul
        ref={list}
        className="no-scrollbar relative flex gap-2 overflow-x-auto px-4 pb-1 sm:px-6"
        aria-label={t.results.chooseConcern}
      >
        {concerns.map((c) => {
          const active = selected?.type === c.type;
          const Icon = concernIcon(c.type);
          return (
            <li key={c.type} className="shrink-0">
              <button
                onClick={() => onSelect({ type: c.type, region: c.primary.region })}
                aria-pressed={active}
                className={`flex min-h-11 items-center gap-2 rounded-full px-4 text-[13px] transition-colors duration-300 ${
                  active ? "bg-ink text-white" : "bg-surface text-ink-soft ring-1 ring-line"
                }`}
              >
                <Icon size={15} weight="light" />
                {concernName(t, c.type)}
                <span className={`tabular-nums ${active ? "text-white/60" : "text-ink-faint"}`}>
                  {c.primary.uiScore}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ─── Concern list ────────────────────────────────────────────────── */

function ConcernList({
  concerns,
  selected,
  onSelect,
}: {
  concerns: Concern[];
  selected: Selection | null;
  onSelect: (s: Selection) => void;
}) {
  const { t } = useLocale();
  const r = t.results;
  return (
    <section aria-labelledby="concerns-title" className="rounded-[1.75rem] bg-surface ring-1 ring-line">
      <div className="flex items-baseline justify-between gap-4 px-6 pb-3 pt-6 sm:px-7">
        <h2 id="concerns-title" className="font-serif text-[28px] leading-none">
          {r.concernsTitle}
        </h2>
        <p className="text-[12px] text-ink-faint">{r.scoreRange}</p>
      </div>
      <ul className="px-2 pb-2">
        {concerns.map((c, i) => {
          const active = selected?.type === c.type;
          const description = concernDescription(t, c.type);
          const Icon = concernIcon(c.type);
          return (
            <motion.li
              key={c.type}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EXPO, delay: 0.35 + i * 0.05 }}
              className={`rounded-[1.25rem] transition-colors duration-500 ease-spring ${
                active ? "bg-bg ring-1 ring-ink/10" : "hover:bg-bg/70"
              }`}
            >
              <button
                onClick={() => onSelect({ type: c.type, region: c.primary.region })}
                aria-pressed={active}
                className="flex w-full items-start gap-4 px-4 py-4 text-left"
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full ring-1 transition-colors duration-500 ${
                    active ? "bg-ink text-white ring-ink" : "bg-surface ring-line"
                  }`}
                >
                  <Icon size={18} weight="light" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-[23px] leading-none">{concernName(t, c.type)}</span>
                    <span className="font-serif text-[26px] tabular-nums leading-none">{c.primary.uiScore}</span>
                  </span>
                  {description && (
                    <span className="mt-1.5 block text-[13px] leading-snug text-ink-soft">{description}</span>
                  )}
                  <ScoreBar value={c.primary.uiScore} active={active} delay={0.5 + i * 0.05} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {active && c.regions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5, ease: SPRING }}
                    className="overflow-hidden"
                  >
                    <div className="pb-4 pl-[4.5rem] pr-4">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-ink-faint">{r.byArea}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {[c.primary, ...c.regions].map((r) => (
                          <RegionChip
                            key={r.region ?? "whole"}
                            region={r}
                            active={selected?.region === r.region}
                            onClick={() => onSelect({ type: c.type, region: r.region })}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ul>
      <p className="border-t border-line px-6 py-4 text-[12.5px] leading-relaxed text-ink-soft sm:px-7">
        {r.footnote}
      </p>
    </section>
  );
}

function ScoreBar({ value, active, delay }: { value: number; active: boolean; delay: number }) {
  return (
    <span className="mt-3.5 block h-[3px] w-full overflow-hidden rounded-full bg-mist">
      <motion.span
        className={`block h-full origin-left rounded-full transition-colors duration-500 ${
          active ? "bg-accent-deep" : "bg-ink/70"
        }`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: Math.max(0, Math.min(100, value)) / 100 }}
        transition={{ duration: 1.3, ease: EXPO, delay }}
      />
    </span>
  );
}

function RegionChip({ region, active, onClick }: { region: Region; active: boolean; onClick: () => void }) {
  const { t } = useLocale();
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-h-9 items-center gap-2 rounded-full px-3.5 text-[12.5px] transition-all duration-500 ease-spring active:scale-[0.97] ${
        active ? "bg-ink text-white" : "bg-surface text-ink-soft ring-1 ring-line hover:text-ink"
      }`}
    >
      {regionName(t, region.region)}
      <span className={`tabular-nums ${active ? "text-white/60" : "text-ink-faint"}`}>{region.uiScore}</span>
    </button>
  );
}
