"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useLocale } from "../i18n/LocaleProvider";
import { EXPO, SPRING } from "../ui";

/**
 * Decorative facial-analysis layer drawn on top of the hero portrait.
 *
 * Plays a repeating sequence of five effects — full-face scan, forehead, eye area,
 * cheeks, jawline — showing exactly one at a time with a clean pause in between.
 * Nothing stays on the face permanently, and the portrait itself is never touched.
 *
 * Coordinates are in the portrait's own pixel space (1286 × 1223), so every overlay stays
 * registered to the face at any size. Purely illustrative — no data is shown.
 */

const W = 1286;
const H = 1223;

/* ─── Facial landmarks (portrait pixel space) ─────────────────────── */

const P = {
  forehead: [668, 395],
  browL: [560, 470],
  browR: [775, 468],
  templeL: [455, 470],
  templeR: [885, 465],
  eyeLo: [492, 545],
  eyeLi: [602, 552],
  eyeRi: [738, 550],
  eyeRo: [842, 540],
  bridge: [670, 578],
  noseTip: [668, 668],
  nostrilL: [622, 690],
  nostrilR: [716, 690],
  cheekL: [512, 665],
  cheekR: [832, 665],
  mouthL: [582, 772],
  mouthR: [768, 770],
  lipTop: [675, 748],
  lipBot: [675, 805],
  jawL: [468, 790],
  jawR: [880, 790],
  chin: [678, 885],
} as const;

type K = keyof typeof P;
type Pt = readonly [number, number];

/* ─── Sequence timing (deterministic) ─────────────────────────────── */

const EFFECTS = ["scan", "forehead", "eyes", "cheeks", "jaw"] as const;
type Effect = (typeof EFFECTS)[number];

const FADE = 0.6; // seconds — fade in / fade out
const SHOW_MS = 2600; // from fade-in start until fade-out starts (≈2s fully visible)
const GAP_MS = 700; // empty pause after the fade-out completes
const FIRST_START = 0.9; // seconds after the hero has entered

/* ─── Shared SVG styling ──────────────────────────────────────────── */

const thin = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const };
const FACE_CLIP = { cx: 672, cy: 612, rx: 268, ry: 345 };

export default function FaceScan({ delay }: { delay: number | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<number | null>(null);
  const firstRun = useRef(true);
  const ready = delay !== null;

  // Sequencer: show effect i → hide → pause → show effect i+1 … Runs only while visible.
  useEffect(() => {
    if (!ready || !inView) return;
    let timer: ReturnType<typeof setTimeout>;
    let i = 0;
    const show = () => {
      setPhase(i);
      timer = setTimeout(hide, SHOW_MS);
    };
    const hide = () => {
      setPhase(null);
      i = (i + 1) % EFFECTS.length;
      timer = setTimeout(show, FADE * 1000 + GAP_MS);
    };
    const startIn = firstRun.current ? (delay ?? 0) + FIRST_START : 0.4;
    firstRun.current = false;
    timer = setTimeout(show, startIn * 1000);
    return () => {
      clearTimeout(timer);
      setPhase(null);
    };
  }, [ready, inView, delay]);

  const effect = phase === null ? null : EFFECTS[phase];

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0" aria-hidden>
      <AnimatePresence mode="wait">
        {effect && (
          <motion.div
            key={effect}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: FADE, ease: SPRING }}
          >
            <EffectLayer effect={effect} reduce={reduce} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EffectLayer({ effect, reduce }: { effect: Effect; reduce: boolean }) {
  switch (effect) {
    case "scan":
      return <ScanEffect reduce={reduce} />;
    case "forehead":
      return <ForeheadEffect />;
    case "eyes":
      return <EyeEffect />;
    case "cheeks":
      return <CheekEffect />;
    case "jaw":
      return <JawEffect />;
  }
}

/* ─── Building blocks ─────────────────────────────────────────────── */

function Stage({ children }: { children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" fill="none">
      {children}
    </svg>
  );
}

/** A small detection point with a soft glow, popping in after `at` seconds. */
function Dot({ p, at, r = 4, glow = true }: { p: Pt; at: number; r?: number; glow?: boolean }) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{ transformOrigin: `${p[0]}px ${p[1]}px` }}
      transition={{ duration: 0.5, ease: EXPO, delay: at }}
    >
      {glow && <circle cx={p[0]} cy={p[1]} r={r * 2.6} fill="#ffffff" opacity="0.16" />}
      <circle cx={p[0]} cy={p[1]} r={r} fill="#ffffff" opacity="0.95" />
    </motion.g>
  );
}

/** A soft expanding ring around a key point. */
function Ping({ p, at }: { p: Pt; at: number }) {
  return (
    <motion.circle
      cx={p[0]}
      cy={p[1]}
      r="9"
      stroke="#ffffff"
      strokeWidth="1"
      {...thin}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: [0, 0.8, 0], scale: [0.6, 1.6, 2.4] }}
      style={{ transformOrigin: `${p[0]}px ${p[1]}px` }}
      transition={{ duration: 1.6, ease: "easeOut", delay: at, repeat: 1, repeatDelay: 0.2 }}
    />
  );
}

/** A delicate contour that draws itself in. */
function Contour({
  d,
  at = 0,
  duration = 1.1,
  dashed = true,
  opacity = 0.8,
}: {
  d: string;
  at?: number;
  duration?: number;
  dashed?: boolean;
  opacity?: number;
}) {
  return (
    <motion.path
      d={d}
      stroke="#ffffff"
      strokeOpacity={opacity}
      strokeWidth="1.2"
      strokeDasharray={dashed ? "3 6" : undefined}
      {...thin}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration, ease: EXPO, delay: at }}
    />
  );
}

/** Thin leader line from a facial region out to its label. */
function Leader({ d, at = 0.35 }: { d: string; at?: number }) {
  return (
    <motion.path
      d={d}
      stroke="#242424"
      strokeOpacity="0.4"
      strokeWidth="1"
      {...thin}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.8, ease: EXPO, delay: at }}
    />
  );
}

/** Region label. `side` decides which edge of the portrait it sits against. */
function Tag({ side, top, which }: { side: "left" | "right"; top: string; which: Effect }) {
  const { t } = useLocale();
  const { region, label } = t.home.scan[which];
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EXPO, delay: 0.5 }}
      className={`absolute -translate-y-1/2 ${side === "left" ? "right-[78%]" : "left-[78%]"}`}
      style={{ top }}
    >
      <div className="rounded-lg bg-white/90 px-2 py-1.5 shadow-[0_10px_30px_-14px_rgba(36,36,36,0.35)] ring-1 ring-ink/[0.06] backdrop-blur-sm sm:rounded-xl sm:px-3 sm:py-2">
        <p className="whitespace-nowrap text-[8px] uppercase tracking-[0.16em] text-ink-faint sm:text-[9.5px]">
          {region}
        </p>
        <p className="mt-0.5 whitespace-nowrap text-[10px] font-medium text-ink sm:text-[12.5px]">{label}</p>
        <div className="relative mt-1.5 h-[2px] w-full overflow-hidden rounded-full bg-mist">
          <motion.span
            className="absolute inset-0 origin-left rounded-full bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.8, ease: "easeInOut", delay: 0.6 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ─── 1. Full-face scan ───────────────────────────────────────────── */

const SCAN_TOP = 250;
const SCAN_TRAVEL = 660;
const SCAN_DURATION = 2.1;
const BOX = { x1: 395, y1: 250, x2: 950, y2: 965 };
const ARM = 46;

function ScanEffect({ reduce }: { reduce: boolean }) {
  // Each landmark lights up as the scan line reaches it.
  const at = (y: number) => 0.1 + ((y - SCAN_TOP) / SCAN_TRAVEL) * SCAN_DURATION;
  return (
    <>
      <Stage>
        <defs>
          <clipPath id="fs-scan-clip">
            <ellipse {...FACE_CLIP} />
          </clipPath>
          <linearGradient id="fs-scan-band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.85" stopColor="#dfe8ee" stopOpacity="0.1" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="fs-scan-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.25" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="0.75" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[
          `M${BOX.x1} ${BOX.y1 + ARM}V${BOX.y1}H${BOX.x1 + ARM}`,
          `M${BOX.x2 - ARM} ${BOX.y1}H${BOX.x2}V${BOX.y1 + ARM}`,
          `M${BOX.x1} ${BOX.y2 - ARM}V${BOX.y2}H${BOX.x1 + ARM}`,
          `M${BOX.x2 - ARM} ${BOX.y2}H${BOX.x2}V${BOX.y2 - ARM}`,
        ].map((path) => (
          <motion.path
            key={path}
            d={path}
            stroke="#242424"
            strokeOpacity="0.5"
            strokeWidth="1.25"
            {...thin}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: EXPO }}
          />
        ))}

        {!reduce && (
          <g clipPath="url(#fs-scan-clip)">
            <motion.g
              initial={{ y: 0 }}
              animate={{ y: SCAN_TRAVEL }}
              transition={{ duration: SCAN_DURATION, ease: "easeInOut", delay: 0.1 }}
            >
              <rect x="380" y={SCAN_TOP - 100} width="590" height="100" fill="url(#fs-scan-band)" />
              <rect x="380" y={SCAN_TOP - 0.75} width="590" height="1.5" fill="url(#fs-scan-line)" />
            </motion.g>
          </g>
        )}

        {(Object.keys(P) as K[]).map((k) => (
          <Dot key={k} p={P[k]} at={reduce ? 0.2 : at(P[k][1])} r={3.6} />
        ))}
      </Stage>
      <Tag side="left" top="29.4%" which="scan" />
    </>
  );
}

/* ─── 2. Forehead ─────────────────────────────────────────────────── */

// Spans from just below the hairline (peak ≈ y 315) down to just above the brows.
const FOREHEAD_CONTOUR = "M505 448 C 510 271, 826 271, 831 448 C 760 422, 576 422, 505 448 Z";
const FOREHEAD_POINTS: Pt[] = [
  [668, 340], [612, 350], [724, 350], [562, 385], [774, 385],
  [640, 380], [696, 380], [668, 410], [600, 415], [736, 415],
];

function ForeheadEffect() {
  return (
    <>
      <Stage>
        <Contour d={FOREHEAD_CONTOUR} />
        {FOREHEAD_POINTS.map((p, i) => (
          <Dot key={i} p={p} at={0.45 + i * 0.07} r={3} />
        ))}
        <Ping p={[668, 395]} at={0.9} />
        <Leader d="M512 410 L470 360 L300 360" />
      </Stage>
      <Tag side="left" top="29.4%" which="forehead" />
    </>
  );
}

/* ─── 3. Eye area (under-eye + crow's feet) ───────────────────────── */

const UNDER_EYE = ["M495 562 Q548 602 600 566", "M740 564 Q790 600 842 556"];
const CROWS_FEET = [
  "M470 534 L446 522", "M466 548 L440 550", "M470 562 L446 576",
  "M864 529 L889 517", "M867 543 L893 545", "M864 557 L888 571",
];
const EYE_POINTS: Pt[] = [
  P.eyeLo, P.eyeLi, P.eyeRi, P.eyeRo,
  [548, 582], [790, 580], [520, 575], [575, 578], [764, 577], [816, 572],
];

function EyeEffect() {
  return (
    <>
      <Stage>
        {UNDER_EYE.map((d, i) => (
          <Contour key={d} d={d} at={i * 0.12} duration={0.9} dashed={false} opacity={0.75} />
        ))}
        {CROWS_FEET.map((d, i) => (
          <Contour key={d} d={d} at={0.4 + i * 0.06} duration={0.5} dashed={false} opacity={0.6} />
        ))}
        {EYE_POINTS.map((p, i) => (
          <Dot key={i} p={p} at={0.5 + i * 0.06} r={i < 4 ? 3.4 : 2.6} glow={i < 4} />
        ))}
        <Ping p={P.eyeRo} at={1} />
        <Leader d="M893 545 L960 500 L1000 500" />
      </Stage>
      <Tag side="right" top="40.9%" which="eyes" />
    </>
  );
}

/* ─── 4. Cheeks ───────────────────────────────────────────────────── */

const CHEEKS = [
  { cx: 518, cy: 690, rx: 70, ry: 78 },
  { cx: 826, cy: 690, rx: 70, ry: 78 },
];

/** Deterministic texture grid inside each cheek, with a fixed offset pattern (no randomness). */
const TEXTURE_POINTS: { p: Pt; dist: number }[] = CHEEKS.flatMap(({ cx, cy, rx, ry }) => {
  const out: { p: Pt; dist: number }[] = [];
  for (let row = -2; row <= 2; row++) {
    for (let col = -2; col <= 2; col++) {
      const x = col * 24 + ((row + 2) % 2) * 12 + (((row * 7 + col * 3) % 3) - 1) * 3;
      const y = row * 27;
      const dist = (x / (rx - 14)) ** 2 + (y / (ry - 14)) ** 2;
      if (dist <= 1) out.push({ p: [cx + x, cy + y], dist });
    }
  }
  return out;
});

function CheekEffect() {
  return (
    <>
      <Stage>
        {CHEEKS.map((c, i) => (
          <motion.ellipse
            key={i}
            {...c}
            stroke="#ffffff"
            strokeOpacity="0.75"
            strokeWidth="1.2"
            strokeDasharray="3 6"
            {...thin}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: EXPO, delay: i * 0.12 }}
          />
        ))}
        {/* Points ripple outward from each cheek's centre. */}
        {TEXTURE_POINTS.map(({ p, dist }, i) => (
          <Dot key={i} p={p} at={0.45 + Math.sqrt(dist) * 0.6} r={2.2} glow={false} />
        ))}
        <Ping p={P.cheekL} at={0.9} />
        <Ping p={P.cheekR} at={1.1} />
        <Leader d="M449 702 L410 735 L300 735" />
      </Stage>
      <Tag side="left" top="60.1%" which="cheeks" />
    </>
  );
}

/* ─── 5. Jawline ──────────────────────────────────────────────────── */

const JAW_CONTOUR =
  "M452 690 C 458 760, 500 830, 580 865 C 630 885, 726 885, 776 865 C 856 830, 898 760, 904 690";
const JAW_POINTS: Pt[] = [[452, 690], P.jawL, [580, 865], P.chin, [776, 865], P.jawR, [904, 690]];

function JawEffect() {
  return (
    <>
      <Stage>
        <Contour d={JAW_CONTOUR} duration={1.5} dashed={false} opacity={0.85} />
        <Contour d={JAW_CONTOUR} at={0.2} duration={1.5} opacity={0.35} />
        {JAW_POINTS.map((p, i) => (
          // Points light up as the contour reaches them.
          <Dot key={i} p={p} at={0.1 + (i / (JAW_POINTS.length - 1)) * 1.3} r={3.2} />
        ))}
        <Ping p={P.chin} at={0.9} />
        <Leader d="M902 740 L960 800 L1000 800" />
      </Stage>
      <Tag side="right" top="65.4%" which="jaw" />
    </>
  );
}
