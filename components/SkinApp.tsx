"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { preload, prepareImage, type PreparedImage } from "@/lib/image";
import { defaultSelection, MIN_SHORT_SIDE, parseOutput, type TaskResponse } from "@/lib/skin";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import Studio from "./analyze/Studio";
import Results from "./analyze/Results";
import { SPRING } from "./ui";

export type Stage = "idle" | "ready" | "analyzing" | "results" | "error";

/** Generic, translatable failure reasons (see `errors` in the dictionaries). */
export type FailureKey = Exclude<keyof Dictionary["errors"], "engine">;

/**
 * A failure is stored as a translation key (plus an optional engine error code), never as
 * an English sentence, so it renders in the visitor's current language.
 */
export type Failure = { key: FailureKey; code?: string; vars?: Record<string, string | number> };

/** Maps the (English) error thrown by `prepareImage` to a translatable failure. */
function imageFailure(error: unknown): Failure {
  const message = error instanceof Error ? error.message : "";
  const small = message.match(/too small \((\d+)×(\d+)\)/);
  if (small) return { key: "tooSmall", vars: { width: small[1], height: small[2], min: MIN_SHORT_SIDE.sd } };
  if (/format/i.test(message)) return { key: "unsupportedFormat" };
  return { key: "unreadable" };
}

const POLL_MS = 2500;
const TIMEOUT_MS = 180_000;
const MAX_POLL_FAILURES = 4;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Raw request/response data is only surfaced in development, via the browser console. */
function devLog(label: string, value: unknown) {
  if (process.env.NODE_ENV === "development") console.debug(`[LETAFÉ] ${label}`, value);
}

export default function SkinApp() {
  const [stage, setStage] = useState<Stage>("idle");
  const [image, setImage] = useState<PreparedImage | null>(null);
  const [response, setResponse] = useState<TaskResponse | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const runId = useRef(0);

  async function selectFile(file: File) {
    runId.current++;
    setFailure(null);
    setResponse(null);
    try {
      const prepared = await prepareImage(file);
      if (image) URL.revokeObjectURL(image.previewUrl);
      setImage(prepared);
      setStage("ready");
    } catch (e) {
      devLog("photo preparation failed", e);
      setFailure(imageFailure(e));
      setStage("error");
    }
  }

  function reset() {
    runId.current++;
    if (image) URL.revokeObjectURL(image.previewUrl);
    setImage(null);
    setResponse(null);
    setFailure(null);
    setElapsed(null);
    setStage("idle");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function analyze() {
    if (!image) return;
    const id = ++runId.current;
    const started = performance.now();
    setStage("analyzing");
    setFailure(null);
    setResponse(null);

    const live = () => id === runId.current;
    const fail = (f: Failure, raw?: unknown) => {
      if (!live()) return;
      if (raw) devLog("analysis error response", raw);
      setResponse(null);
      setFailure(f);
      setStage("error");
    };

    let taskId: string;
    try {
      const form = new FormData();
      form.append("image", image.file);
      form.append("mode", image.mode);
      const res = await fetch("/api/analyze", { method: "POST", body: form });
      const json = await res.json().catch(() => ({}));
      if (!live()) return;
      if (!res.ok || !json.taskId) {
        const raw = json.response as TaskResponse | undefined;
        const code = raw?.error_code;
        return fail({ key: res.status === 429 ? "rateLimited" : "startFailed", code }, raw ?? json);
      }
      taskId = json.taskId;
      devLog("analysis request", { ...json.request, taskId });
    } catch {
      return fail({ key: "network" });
    }

    let misses = 0;
    while (performance.now() - started < TIMEOUT_MS) {
      await sleep(POLL_MS);
      if (!live()) return;

      let body: TaskResponse;
      let ok: boolean;
      try {
        const poll = await fetch(`/api/analyze/${encodeURIComponent(taskId)}`, { cache: "no-store" });
        ok = poll.ok;
        body = (await poll.json()) as TaskResponse;
      } catch {
        if (++misses >= MAX_POLL_FAILURES) {
          return fail({ key: "lostConnection" });
        }
        continue;
      }
      if (!live()) return;

      const status = body?.data?.task_status;
      if (status === "success") {
        devLog("analysis response", body);
        const { concerns } = parseOutput(body.data?.results?.output ?? []);
        const first = defaultSelection(concerns);
        const mask = concerns.find((c) => c.type === first?.type)?.primary.maskUrl;
        await preload([image.previewUrl, mask]);
        if (!live()) return;
        setResponse(body);
        setElapsed((performance.now() - started) / 1000);
        setStage("results");
        window.scrollTo({ top: 0 });
        return;
      }
      if (status === "error") {
        const code = body?.data?.error ?? undefined;
        return fail({ key: "incomplete", code }, body);
      }
      if (!ok) {
        if (++misses >= MAX_POLL_FAILURES) {
          return fail({ key: "noResponse", code: body?.error_code }, body);
        }
        continue;
      }
      misses = 0;
    }
    fail({ key: "timeout" });
  }

  const showResults = stage === "results" && image && response;

  return (
    <AnimatePresence mode="wait">
      {showResults ? (
        <motion.div
          key="results"
          className="flex-1"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.7, ease: SPRING }}
        >
          <Results image={image} response={response} elapsed={elapsed} onReset={reset} />
        </motion.div>
      ) : (
        <motion.div
          key="studio"
          className="flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: SPRING }}
        >
          <Studio
            stage={stage}
            image={image}
            failure={failure}
            onSelect={selectFile}
            onAnalyze={analyze}
            onReset={reset}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
