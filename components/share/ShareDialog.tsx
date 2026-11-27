"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  CheckCircle,
  Copy,
  DownloadSimple,
  EnvelopeSimple,
  Export,
  InstagramLogo,
  LinkSimple,
  SpinnerGap,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { localeInfo } from "@/lib/i18n/config";
import { useLocale } from "../i18n/LocaleProvider";
import { EXPO, SPRING } from "../ui";
import { renderShareImage, SHARE_SIZES, type ShareConcern, type ShareData, type ShareFormat } from "./shareImage";
import {
  buildShareMessage,
  canShareFile,
  copyText,
  downloadBlob,
  isTouchDevice,
  mailtoUrl,
  openLink,
  nativeShare,
  siteHost,
  siteUrl,
  whatsappUrl,
} from "./shareUtils";

const noopSubscribe = () => () => {};

type Rendered = { signature: string; post: { blob: Blob; url: string }; story: { blob: Blob; url: string } };
type Status = { text: string; tone: "ok" | "info" | "warn"; action?: { label: string; run: () => void } };

export default function ShareDialog({
  open,
  onClose,
  overall,
  skinAge,
  concerns,
}: {
  open: boolean;
  onClose: () => void;
  overall?: number;
  skinAge?: number;
  concerns: ShareConcern[];
}) {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && <Panel onClose={onClose} overall={overall} skinAge={skinAge} concerns={concerns} />}
    </AnimatePresence>,
    document.body,
  );
}

function Panel({
  onClose,
  overall,
  skinAge,
  concerns,
}: {
  onClose: () => void;
  overall?: number;
  skinAge?: number;
  concerns: ShareConcern[];
}) {
  const { t, locale, dateLocale } = useLocale();
  const htmlLang = localeInfo(locale).htmlLang;
  const sh = t.share;
  const [format, setFormat] = useState<ShareFormat>("post");
  const [selected, setSelected] = useState<string[]>(() => concerns.map((c) => c.type));
  const [rendered, setRendered] = useState<Rendered | null>(null);
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);
  const [copied, setCopied] = useState<"message" | "link" | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const url = useMemo(() => siteUrl(), []);
  const message = useMemo(() => buildShareMessage(t, { overall, skinAge }, url), [t, overall, skinAge, url]);
  const shown = useMemo(() => concerns.filter((c) => selected.includes(c.type)), [concerns, selected]);
  const signature = `${locale}|${shown.map((c) => c.type).join(",")}`;
  const ready = rendered?.signature === signature ? rendered : null;

  // Generate both formats off the main interaction path; regenerate when language or selection changes.
  useEffect(() => {
    let cancelled = false;
    const data: ShareData = {
      overall,
      skinAge,
      concerns: shown,
      date: new Date().toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" }),
    };
    const host = siteHost(url);
    const timer = setTimeout(async () => {
      try {
        const [post, story] = await Promise.all([
          renderShareImage("post", data, sh.image, host, htmlLang),
          renderShareImage("story", data, sh.image, host, htmlLang),
        ]);
        if (cancelled) return;
        setFailed(false);
        setRendered((prev) => {
          if (prev) {
            URL.revokeObjectURL(prev.post.url);
            URL.revokeObjectURL(prev.story.url);
          }
          return {
            signature,
            post: { blob: post, url: URL.createObjectURL(post) },
            story: { blob: story, url: URL.createObjectURL(story) },
          };
        });
      } catch {
        if (!cancelled) setFailed(true);
      }
    }, 60);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [signature, overall, skinAge, shown, dateLocale, sh.image, url, htmlLang]);

  // Revoke object URLs when the dialog closes.
  const latest = useRef(rendered);
  useEffect(() => {
    latest.current = rendered;
  }, [rendered]);
  useEffect(
    () => () => {
      if (latest.current) {
        URL.revokeObjectURL(latest.current.post.url);
        URL.revokeObjectURL(latest.current.story.url);
      }
    },
    [],
  );

  // Scroll lock, Escape to close, focus management.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  /* ─── Actions ───────────────────────────────────────────────────── */

  const fileFor = (f: ShareFormat) =>
    ready ? new File([ready[f].blob], `${sh.fileName}-${f}.png`, { type: "image/png" }) : null;

  const download = (f: ShareFormat) => {
    if (!ready) return;
    downloadBlob(ready[f].blob, `${sh.fileName}-${f}.png`);
  };

  const copy = async (what: "message" | "link") => {
    const ok = await copyText(what === "message" ? message : url);
    if (ok) {
      setCopied(what);
      setTimeout(() => setCopied(null), 1800);
      setStatus({ text: what === "message" ? sh.status.messageCopied : sh.status.linkCopied, tone: "ok" });
    } else {
      setStatus({ text: sh.status.copyFailed, tone: "warn" });
    }
  };

  /** Native share sheet on touch devices; otherwise download the image and copy the caption. */
  const imageFlow = async (f: ShareFormat, readyText: string) => {
    setFormat(f);
    const file = fileFor(f);
    if (!file) return;
    if (isTouchDevice() && canShareFile(file)) {
      const result = await nativeShare({ files: [file], text: message });
      if (result === "shared") return setStatus({ text: sh.status.shared, tone: "ok" });
      if (result === "cancelled") return;
    }
    download(f);
    const copiedOk = await copyText(message);
    setStatus({ text: copiedOk ? readyText : `${sh.status.downloaded} ${sh.status.copyFailed}`, tone: copiedOk ? "ok" : "warn" });
  };

  const shareWhatsApp = async () => {
    const file = fileFor("post");
    if (file && isTouchDevice() && canShareFile(file)) {
      const result = await nativeShare({ files: [file], text: message });
      if (result === "shared") return setStatus({ text: sh.status.shared, tone: "ok" });
      if (result === "cancelled") return;
    }
    openLink(whatsappUrl(message), true);
    setStatus({
      text: sh.status.whatsappOpened,
      tone: "info",
      action: { label: sh.download, run: () => download("post") },
    });
  };

  const shareEmail = () => {
    openLink(mailtoUrl(sh.emailSubject, message));
    const file = fileFor(format);
    const canAttach = !!file && canShareFile(file);
    setStatus({
      text: sh.status.emailOpened,
      tone: "info",
      action: canAttach
        ? {
            label: sh.status.attachImage,
            run: async () => {
              const result = await nativeShare({ files: [file!], title: sh.emailSubject, text: message });
              if (result === "failed") download(format);
            },
          }
        : { label: sh.status.downloadToAttach, run: () => download(format) },
    });
  };

  const shareMore = async () => {
    const file = fileFor(format);
    if (!file) return;
    const result = await nativeShare(
      canShareFile(file) ? { files: [file], text: message, title: sh.emailSubject } : { text: message, title: sh.emailSubject },
    );
    if (result === "shared") setStatus({ text: sh.status.shared, tone: "ok" });
  };

  const supportsNativeShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const platforms: { id: string; label: string; icon: ReactNode; run: () => void }[] = [
    { id: "whatsapp", label: sh.platforms.whatsapp, icon: <WhatsappLogo size={22} weight="light" />, run: shareWhatsApp },
    {
      id: "whatsapp-status",
      label: sh.platforms.whatsappStatus,
      icon: <WhatsappLogo size={22} weight="duotone" />,
      run: () => imageFlow("story", sh.status.readyForWhatsappStatus),
    },
    {
      id: "instagram-story",
      label: sh.platforms.instagramStory,
      icon: <InstagramLogo size={22} weight="duotone" />,
      run: () => imageFlow("story", sh.status.readyForInstagramStory),
    },
    {
      id: "instagram-post",
      label: sh.platforms.instagramPost,
      icon: <InstagramLogo size={22} weight="light" />,
      run: () => imageFlow("post", sh.status.readyForInstagramPost),
    },
    { id: "email", label: sh.platforms.email, icon: <EnvelopeSimple size={22} weight="light" />, run: shareEmail },
  ];
  if (supportsNativeShare) {
    platforms.push({ id: "more", label: sh.platforms.more, icon: <Export size={22} weight="light" />, run: shareMore });
  }

  const toggleConcern = (type: string) =>
    setSelected((prev) =>
      prev.includes(type) ? (prev.length > 1 ? prev.filter((t) => t !== type) : prev) : [...prev, type],
    );

  const { width, height } = SHARE_SIZES[format];

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: SPRING }}
    >
      <div className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]" onClick={onClose} aria-hidden />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-title"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.55, ease: EXPO }}
        className="relative flex max-h-[94svh] w-full max-w-[1040px] flex-col overflow-y-auto overscroll-contain rounded-t-[1.75rem] md:overflow-hidden bg-bg shadow-[0_40px_100px_-40px_rgba(0,0,0,0.6)] sm:max-h-[calc(100svh-2rem)] sm:rounded-[1.75rem] md:flex-row"
      >
        {/* Preview */}
        <div className="relative flex shrink-0 flex-col items-center gap-4 bg-mist px-5 pb-5 pt-6 md:w-[44%] md:justify-center md:px-8 md:py-8">
          <div
            className="relative w-full max-w-[calc(min(36svh,560px)*var(--r))] overflow-hidden rounded-xl bg-bg shadow-[0_24px_50px_-28px_rgba(36,36,36,0.5)] ring-1 ring-ink/[0.06] md:max-w-[calc(min(100svh-11rem,700px)*var(--r))]"
            style={{ aspectRatio: `${width} / ${height}`, "--r": width / height } as React.CSSProperties}
          >
            <AnimatePresence mode="wait">
              {ready ? (
                <motion.img
                  key={`${format}-${ready.signature}`}
                  src={ready[format].url}
                  alt={sh.preview}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 size-full object-contain"
                />
              ) : (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[12.5px] text-ink-faint"
                  role="status"
                >
                  {failed ? (
                    <span className="px-6 text-center">{sh.imageFailed}</span>
                  ) : (
                    <>
                      <SpinnerGap size={22} className="animate-spin" />
                      {sh.generating}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div role="radiogroup" aria-label={sh.format} className="flex rounded-full bg-bg p-1 ring-1 ring-line">
            {(["post", "story"] as const).map((f) => (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={format === f}
                onClick={() => setFormat(f)}
                className={`relative min-h-9 rounded-full px-4 text-[12.5px] transition-colors duration-300 ${
                  format === f ? "text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {format === f && (
                  <motion.span layoutId="share-format" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.4, ease: SPRING }} />
                )}
                <span className="relative">{sh.formats[f]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-1 flex-col md:min-h-0 md:overflow-y-auto">
          <div className="flex items-start justify-between gap-4 px-5 pt-6 sm:px-8 sm:pt-8">
            <div>
              <h2 id="share-title" className="font-serif text-[32px] leading-none sm:text-[36px]">
                {sh.dialogTitle}
              </h2>
              <p className="mt-2 text-[13.5px] text-ink-soft">{sh.dialogText}</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="-mr-2 -mt-1 flex size-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.06]"
            >
              <X size={20} weight="light" />
            </button>
          </div>

          <div className="space-y-6 px-5 pb-6 pt-6 sm:px-8 sm:pb-8">
            {/* Concern selection */}
            {concerns.length > 1 && (
              <section>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-faint">{sh.include}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {concerns.map((c) => {
                    const on = selected.includes(c.type);
                    return (
                      <button
                        key={c.type}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleConcern(c.type)}
                        className={`flex min-h-8 items-center gap-1.5 rounded-full px-3 text-[12.5px] transition-colors duration-300 ${
                          on ? "bg-ink text-white" : "bg-surface text-ink-soft ring-1 ring-line hover:text-ink"
                        }`}
                      >
                        {on && <Check size={11} weight="bold" />}
                        {c.name}
                        <span className={on ? "text-white/60" : "text-ink-faint"}>{c.score}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Platforms */}
            <section>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-faint">{sh.shareTo}</h3>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {platforms.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={p.run}
                    disabled={!ready}
                    className="group flex min-h-[84px] flex-col items-center justify-center gap-2 rounded-2xl bg-surface px-2 py-3 text-center ring-1 ring-line transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:ring-ink/20 disabled:pointer-events-none disabled:opacity-50"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-bg text-ink transition-colors duration-300 group-hover:bg-accent-wash">
                      {p.icon}
                    </span>
                    <span className="text-[12px] leading-tight text-ink">{p.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Message */}
            <section>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-faint">{sh.messageLabel}</h3>
              </div>
              <textarea
                readOnly
                value={message}
                rows={7}
                aria-label={sh.messageLabel}
                onFocus={(e) => e.currentTarget.select()}
                className="mt-3 w-full resize-none rounded-2xl bg-surface p-4 text-[13px] leading-relaxed text-ink-soft ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-accent-deep"
              />
              <div className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
                <ActionButton onClick={() => copy("message")} icon={copied === "message" ? <Check size={15} weight="bold" /> : <Copy size={15} />}>
                  {copied === "message" ? sh.copied : sh.copyMessage}
                </ActionButton>
                <ActionButton onClick={() => copy("link")} icon={copied === "link" ? <Check size={15} weight="bold" /> : <LinkSimple size={15} />}>
                  {copied === "link" ? sh.copied : sh.copyLink}
                </ActionButton>
                <ActionButton
                  primary
                  disabled={!ready}
                  onClick={() => {
                    download(format);
                    setStatus({ text: sh.status.downloaded, tone: "ok" });
                  }}
                  icon={<DownloadSimple size={15} />}
                >
                  {sh.download}
                </ActionButton>
              </div>
            </section>

            {/* Status */}
            <div aria-live="polite" className="min-h-0">
              <AnimatePresence mode="wait">
                {status && (
                  <motion.div
                    key={status.text}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: SPRING }}
                    className={`flex flex-col gap-3 rounded-2xl p-4 text-[13px] leading-relaxed sm:flex-row sm:items-center sm:justify-between ${
                      status.tone === "warn" ? "bg-[#f3ece4] text-ink" : "bg-accent-wash text-ink"
                    }`}
                  >
                    <span className="flex gap-2.5">
                      <CheckCircle size={17} weight="light" className="mt-0.5 shrink-0" />
                      {status.text}
                    </span>
                    {status.action && (
                      <button
                        type="button"
                        onClick={status.action.run}
                        className="shrink-0 rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#333]"
                      >
                        {status.action.label}
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ActionButton({
  children,
  icon,
  onClick,
  primary = false,
  disabled = false,
}: {
  children: ReactNode;
  icon: ReactNode;
  onClick: () => void;
  primary?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50 ${
        primary ? "bg-ink text-white hover:bg-[#333]" : "bg-surface text-ink ring-1 ring-line hover:ring-ink/25"
      }`}
    >
      {icon}
      {children}
    </button>
  );
}
