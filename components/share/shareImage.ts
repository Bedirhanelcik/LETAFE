/**
 * Renders the shareable result image on a canvas, entirely in the browser.
 *
 * Only values from the real analysis response are drawn (overall score, skin age and
 * concern scores). The user's photo is never included.
 */

export type ShareFormat = "post" | "story";

export const SHARE_SIZES: Record<ShareFormat, { width: number; height: number }> = {
  post: { width: 1080, height: 1350 }, // Instagram post, 4:5
  story: { width: 1080, height: 1920 }, // Instagram Story / WhatsApp Status, 9:16
};

export type ShareConcern = { type: string; name: string; score: number };

export type ShareData = {
  overall?: number;
  skinAge?: number;
  concerns: ShareConcern[];
  date: string;
};

export type ShareImageLabels = {
  report: string;
  heading: string;
  overall: string;
  skinAge: string;
  years: string;
  concerns: string;
  disclaimer: string;
};

const C = {
  bg: "#f8f7f4",
  ink: "#242424",
  soft: "#5d5d5b",
  faint: "#8a8b8e",
  mist: "#e9e8e4",
  silver: "#b8babd",
  accent: "#a6b9c5",
  accentDeep: "#557083",
  line: "rgba(36,36,36,0.12)",
};

type Fonts = { serif: string; sans: string };

function cssFont(variable: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value ? `${value}, ${fallback}` : fallback;
}

async function loadFonts(): Promise<Fonts> {
  const fonts = {
    serif: cssFont("--font-instrument-serif", "Georgia, 'Times New Roman', serif"),
    sans: cssFont("--font-geist-sans", "system-ui, -apple-system, 'Segoe UI', sans-serif"),
  };
  // Make sure the web fonts are ready before drawing, but never block forever.
  await Promise.race([
    Promise.all([
      document.fonts.load(`400 96px ${fonts.serif}`, "LETAFÉ 0123456789"),
      document.fonts.load(`italic 400 24px ${fonts.serif}`, "a"),
      document.fonts.load(`400 24px ${fonts.sans}`, "a"),
      document.fonts.load(`500 24px ${fonts.sans}`, "a"),
    ]).catch(() => undefined),
    new Promise((r) => setTimeout(r, 2500)),
  ]);
  return fonts;
}

/* ─── Drawing helpers ─────────────────────────────────────────────── */

/** Draws letter-spaced text (canvas letterSpacing isn't available everywhere). */
function tracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
  align: "left" | "right" | "center" = "left",
) {
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
  let cx = align === "left" ? x : align === "right" ? x - total : x - total / 2;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = "left";
  chars.forEach((ch, i) => {
    ctx.fillText(ch, cx, y);
    cx += widths[i] + spacing;
  });
  ctx.textAlign = prevAlign;
  return total;
}

/** Sets the largest font size (down to `min`) at which `text` fits in `maxWidth`. */
function fit(ctx: CanvasRenderingContext2D, text: string, font: (size: number) => string, size: number, maxWidth: number, min = 18) {
  let s = size;
  ctx.font = font(s);
  while (s > min && ctx.measureText(text).width > maxWidth) {
    s -= 2;
    ctx.font = font(s);
  }
  return s;
}

function hairline(ctx: CanvasRenderingContext2D, x1: number, y: number, x2: number, color = C.line) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
}

function scoreRing(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, value: number, fonts: Fonts, scale: number) {
  const pct = Math.max(0, Math.min(100, value)) / 100;

  // Fine gauge ticks around the ring.
  ctx.strokeStyle = C.silver;
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const long = i % 5 === 0;
    const r1 = r + 26 * scale;
    const r2 = r + (long ? 40 : 33) * scale;
    ctx.globalAlpha = long ? 0.75 : 0.4;
    ctx.lineWidth = long ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Track + value arc.
  const lw = 14 * scale;
  ctx.lineCap = "round";
  ctx.lineWidth = lw;
  ctx.strokeStyle = C.mist;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  grad.addColorStop(0, C.accent);
  grad.addColorStop(1, C.accentDeep);
  ctx.strokeStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
  ctx.stroke();
  ctx.lineCap = "butt";

  // Value.
  ctx.fillStyle = C.ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `400 ${Math.round(r * 0.92)}px ${fonts.serif}`;
  ctx.fillText(String(Math.round(value)), cx, cy + r * 0.26);
  ctx.fillStyle = C.faint;
  ctx.font = `400 ${Math.round(24 * scale)}px ${fonts.sans}`;
  ctx.fillText("/ 100", cx, cy + r * 0.26 + 44 * scale);
  ctx.textAlign = "left";
}

/* ─── Main renderer ───────────────────────────────────────────────── */

export async function renderShareImage(
  format: ShareFormat,
  data: ShareData,
  labels: ShareImageLabels,
  host: string,
  lang = "en",
): Promise<Blob> {
  const fonts = await loadFonts();
  // Locale-aware capitals (e.g. Turkish "i" → "İ").
  const up = (text: string) => text.toLocaleUpperCase(lang);
  const { width: W, height: H } = SHARE_SIZES[format];
  const story = format === "story";
  const s = story ? 1.12 : 1; // type scale
  const M = story ? 96 : 84; // outer margin

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported");
  ctx.textBaseline = "alphabetic";

  // Background with a soft, barely-there light falloff.
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.85, H * 0.12, 0, W * 0.85, H * 0.12, W * 0.9);
  glow.addColorStop(0, "rgba(255,255,255,0.9)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Header: wordmark + date.
  let y = story ? 150 : 112;
  ctx.fillStyle = C.ink;
  ctx.font = `400 ${Math.round(40 * s)}px ${fonts.serif}`;
  tracked(ctx, "LETAFÉ", M, y, 13 * s);
  ctx.fillStyle = C.faint;
  ctx.font = `400 ${Math.round(22 * s)}px ${fonts.sans}`;
  ctx.textAlign = "right";
  ctx.fillText(data.date, W - M, y);
  ctx.textAlign = "left";
  y += story ? 46 : 38;
  hairline(ctx, M, y, W - M);

  // Eyebrow + heading.
  y += story ? 130 : 92;
  ctx.fillStyle = C.soft;
  ctx.font = `500 ${Math.round(20 * s)}px ${fonts.sans}`;
  ctx.fillRect(M, y - 7 * s, 34 * s, 1.5);
  tracked(ctx, up(labels.report), M + 50 * s, y, 4.5 * s);
  y += story ? 118 : 100;
  ctx.fillStyle = C.ink;
  fit(ctx, labels.heading, (size) => `400 ${size}px ${fonts.serif}`, Math.round(96 * s), W - 2 * M);
  ctx.fillText(labels.heading, M - 4, y);

  // Scores block.
  const hasOverall = data.overall !== undefined;
  const hasAge = data.skinAge !== undefined;
  y += story ? 90 : 56;

  if (hasOverall) {
    const r = story ? 200 : 150;
    const cx = story ? W / 2 : M + r + 40;
    const cy = y + r + 40;
    scoreRing(ctx, cx, cy, r, data.overall!, fonts, s);

    if (story) {
      // Labels centred under the ring.
      let ly = cy + r + 110;
      ctx.fillStyle = C.soft;
      ctx.font = `500 ${Math.round(20 * s)}px ${fonts.sans}`;
      tracked(ctx, up(labels.overall), W / 2, ly, 4.5 * s, "center");
      if (hasAge) {
        ly += 70;
        hairline(ctx, W / 2 - 60, ly - 30, W / 2 + 60);
        ly += 30;
        ctx.fillStyle = C.soft;
        tracked(ctx, up(labels.skinAge), W / 2, ly, 4.5 * s, "center");
        ly += 116;
        drawAge(ctx, data.skinAge!, labels.years, W / 2, ly, fonts, 112, "center");
      }
      y = ly + (hasAge ? 120 : 90);
    } else {
      // Labels to the right of the ring.
      const x = cx + r + 90;
      ctx.fillStyle = C.soft;
      ctx.font = `500 20px ${fonts.sans}`;
      tracked(ctx, up(labels.overall), x, cy - (hasAge ? 92 : 0), 4.5);
      if (hasAge) {
        hairline(ctx, x, cy - 44, W - M);
        ctx.fillStyle = C.soft;
        tracked(ctx, up(labels.skinAge), x, cy + 4, 4.5);
        drawAge(ctx, data.skinAge!, labels.years, x, cy + 112, fonts, 104, "left");
      }
      y = cy + r + 96;
    }
  } else if (hasAge) {
    ctx.fillStyle = C.soft;
    ctx.font = `500 ${Math.round(20 * s)}px ${fonts.sans}`;
    tracked(ctx, up(labels.skinAge), M, y + 40, 4.5 * s);
    drawAge(ctx, data.skinAge!, labels.years, M, y + 170 * s, fonts, 130, "left");
    y += 230 * s;
  }

  // Concerns, in two balanced columns.
  if (data.concerns.length > 0) {
    ctx.fillStyle = C.soft;
    ctx.font = `500 ${Math.round(20 * s)}px ${fonts.sans}`;
    tracked(ctx, up(labels.concerns), M, y, 4.5 * s);
    y += 28;
    hairline(ctx, M, y, W - M);
    y += story ? 26 : 18;

    const footerTop = H - (story ? 170 : 118);
    const perCol = Math.ceil(data.concerns.length / 2);
    const gap = 64;
    const colW = (W - 2 * M - gap) / 2;
    const rowH = Math.min(story ? 128 : 96, (footerTop - y - 20) / perCol);
    const ranked = [...data.concerns].sort((a, b) => b.score - a.score);
    const top = ranked[0]?.type;

    data.concerns.forEach((c, i) => {
      const col = i < perCol ? 0 : 1;
      const row = col === 0 ? i : i - perCol;
      const x = M + col * (colW + gap);
      const base = y + row * rowH + rowH * 0.5;

      ctx.fillStyle = C.ink;
      fit(ctx, c.name, (size) => `400 ${size}px ${fonts.serif}`, Math.round(36 * s), colW - 90);
      ctx.fillText(c.name, x, base);
      ctx.font = `400 ${Math.round(38 * s)}px ${fonts.serif}`;
      ctx.textAlign = "right";
      ctx.fillText(String(c.score), x + colW, base);
      ctx.textAlign = "left";

      const by = base + 20 * s;
      const bh = 5 * s;
      ctx.fillStyle = C.mist;
      roundRect(ctx, x, by, colW, bh, bh / 2);
      ctx.fillStyle = c.type === top ? C.accentDeep : C.ink;
      ctx.globalAlpha = c.type === top ? 1 : 0.78;
      roundRect(ctx, x, by, Math.max(bh, (colW * Math.max(0, Math.min(100, c.score))) / 100), bh, bh / 2);
      ctx.globalAlpha = 1;
    });
  }

  // Footer: site + disclaimer.
  const fy = H - (story ? 110 : 70);
  hairline(ctx, M, fy - (story ? 60 : 46), W - M);
  ctx.fillStyle = C.ink;
  ctx.font = `500 ${Math.round(20 * s)}px ${fonts.sans}`;
  tracked(ctx, up(host), M, fy, 3.5 * s);
  ctx.fillStyle = C.faint;
  const disclaimerMax = W - 2 * M - ctx.measureText(host).width - 140;
  fit(ctx, labels.disclaimer, (size) => `italic 400 ${size}px ${fonts.serif}`, Math.round(24 * s), disclaimerMax, 16);
  ctx.textAlign = "right";
  ctx.fillText(labels.disclaimer, W - M, fy);
  ctx.textAlign = "left";

  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Image export failed"))), "image/png"),
  );
}

function drawAge(
  ctx: CanvasRenderingContext2D,
  age: number,
  years: string,
  x: number,
  y: number,
  fonts: Fonts,
  size: number,
  align: "left" | "center",
) {
  ctx.font = `400 ${size}px ${fonts.serif}`;
  const value = String(age);
  const vw = ctx.measureText(value).width;
  ctx.font = `400 ${Math.round(size * 0.26)}px ${fonts.sans}`;
  const uw = ctx.measureText(years).width;
  const total = vw + 14 + uw;
  const start = align === "center" ? x - total / 2 : x;
  ctx.fillStyle = C.ink;
  ctx.font = `400 ${size}px ${fonts.serif}`;
  ctx.fillText(value, start, y);
  ctx.fillStyle = C.faint;
  ctx.font = `400 ${Math.round(size * 0.26)}px ${fonts.sans}`;
  ctx.fillText(years, start + vw + 14, y);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}
