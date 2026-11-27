import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ShareData } from "./shareImage";

/** LETAFÉ's production domain — the default link in share images, messages, WhatsApp and email. */
export const PRODUCTION_SITE_URL = "https://letafe.vercel.app";

/**
 * Public site URL used in share messages and on the share image.
 *
 * 1. `NEXT_PUBLIC_SITE_URL`, when configured (inlined at build time).
 * 2. In production builds, the LETAFÉ production domain — never localhost.
 * 3. Only in local development (`npm run dev`), the current origin, e.g. http://localhost:3000.
 */
export function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (configured) return configured;
  if (process.env.NODE_ENV === "production") return PRODUCTION_SITE_URL;
  return window.location.origin;
}

export function siteHost(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));

/** The ready-to-copy share message, built only from values the analysis actually returned. */
export function buildShareMessage(t: Dictionary, data: Pick<ShareData, "overall" | "skinAge">, url: string) {
  const m = t.share.message;
  const lines: string[] = [m.intro, ""];
  if (data.overall !== undefined) lines.push(fill(m.score, { score: Math.round(data.overall) }));
  if (data.skinAge !== undefined) lines.push(fill(m.age, { age: data.skinAge }));
  if (data.overall !== undefined || data.skinAge !== undefined) lines.push("");
  lines.push(m.invite, "", url, "", m.signature);
  return lines.join("\n");
}

/**
 * Copies text. Uses the async Clipboard API, but never waits on it for more than a moment —
 * some browsers leave the promise pending (e.g. behind a permission prompt) — and then falls
 * back to the legacy hidden-textarea method.
 */
export async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    const result = await Promise.race([
      navigator.clipboard.writeText(text).then(
        () => "ok" as const,
        () => "failed" as const,
      ),
      new Promise<"timeout">((r) => setTimeout(() => r("timeout"), 1000)),
    ]);
    if (result === "ok") return true;
  }
  return legacyCopy(text);
}

function legacyCopy(text: string): boolean {
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

export function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** True when the browser can share this file through the native share sheet. */
export function canShareFile(file: File) {
  try {
    return typeof navigator !== "undefined" && !!navigator.canShare?.({ files: [file] });
  } catch {
    return false;
  }
}

/** Touch-first devices, where the native share sheet reaches installed apps like Instagram. */
export function isTouchDevice() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
}

export type NativeShareResult = "shared" | "cancelled" | "failed";

export async function nativeShare(data: ShareData_ & { files?: File[] }): Promise<NativeShareResult> {
  try {
    await navigator.share(data);
    return "shared";
  } catch (e) {
    return e instanceof DOMException && e.name === "AbortError" ? "cancelled" : "failed";
  }
}

type ShareData_ = { title?: string; text?: string; url?: string };

export function whatsappUrl(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(subject: string, body: string) {
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Opens a link (mailto:, https://wa.me/…) through a temporary anchor, as a user click would. */
export function openLink(href: string, newTab = false) {
  const a = document.createElement("a");
  a.href = href;
  if (newTab) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  document.body.appendChild(a);
  a.click();
  a.remove();
}
