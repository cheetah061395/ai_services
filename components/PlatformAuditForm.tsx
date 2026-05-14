"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { requestPlatformAudit } from "@/app/platform/actions";

type PlatformAuditState = {
  error?: string;
  progressUrl?: string;
  reportUrl?: string;
  rootDomain?: string;
  runId?: number;
};

const initialState: PlatformAuditState = {};

type AuditProgress = {
  progressDone?: number;
  progressTotal?: number;
  status: "running" | "completed" | "failed";
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      className="min-h-12 rounded-md bg-white px-5 text-base font-medium text-black hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
      disabled={pending}
      type="submit"
    >
      {pending ? "Starting..." : "Get audit"}
    </button>
  );
}

export function PlatformAuditForm() {
  const [state, formAction] = useFormState(requestPlatformAudit, initialState);
  const [isReportReady, setIsReportReady] = useState(false);
  const [progress, setProgress] = useState<AuditProgress | null>(null);

  useEffect(() => {
    setIsReportReady(false);
    setProgress(null);
    if (!state.progressUrl || !state.reportUrl) return;

    let cancelled = false;

    async function checkProgress() {
      try {
        const response = await fetch(`/api/platform-audit-progress?progressUrl=${encodeURIComponent(state.progressUrl ?? "")}`, {
          cache: "no-store"
        });
        if (!response.ok) return;
        const nextProgress = (await response.json()) as AuditProgress;
        if (cancelled) return;
        setProgress(nextProgress);
        if (nextProgress.status === "completed") {
          setIsReportReady(true);
        }
      } catch {
        // Keep the progress message visible if status polling is temporarily unavailable.
      }
    }

    void checkProgress();
    const intervalId = window.setInterval(checkProgress, 5000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [state.progressUrl, state.reportUrl]);

  const progressPercent =
    progress && progress.progressTotal && progress.progressTotal > 0
      ? Math.min(100, Math.round(((progress.progressDone ?? 0) / progress.progressTotal) * 100))
      : null;

  return (
    <form action={formAction} className="mt-6 space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="audit-url">
          Website URL
        </label>
        <input
          className="min-h-12 flex-1 rounded-md border border-white/15 bg-white px-4 text-base text-black outline-none placeholder:text-black/45 focus:border-white"
          id="audit-url"
          name="url"
          placeholder="https://example.com"
          required
          type="url"
        />
        <SubmitButton />
      </div>
      {state.error ? <p className="text-sm text-red-200">{state.error}</p> : null}
      {state.reportUrl ? (
        <div className="text-sm text-white/75">
          {isReportReady ? (
            <>
              Audit complete for {state.rootDomain}.{" "}
              <a className="font-medium text-white underline underline-offset-4" href={state.reportUrl} rel="noreferrer" target="_blank">
                Open report
              </a>
            </>
          ) : (
            <>
              <span className="block font-medium uppercase tracking-[0.12em] text-white">AUDIT IN PROGRESS ~5 mins</span>
              <span className="mt-3 block h-2 overflow-hidden rounded-full bg-white/10">
                <span
                  className={`block h-full rounded-full bg-white ${progressPercent === null ? "w-1/3 animate-pulse" : ""}`}
                  style={progressPercent === null ? undefined : { width: `${progressPercent}%` }}
                />
              </span>
            </>
          )}
        </div>
      ) : null}
    </form>
  );
}
