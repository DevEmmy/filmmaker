"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { Loader2, Upload, Wand2 } from "lucide-react";
import { WorkflowStrip } from "./WorkflowStrip";
import type { ProjectAnalysis } from "@/lib/types";
import type { MatchSessionPayload } from "@/lib/session-types";
import { MATCH_SESSION_KEY } from "@/lib/session-types";
import { DEMO_VIDEO_MP4 } from "@/lib/demo-video";

export function HomeClient() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewAnalysis, setPreviewAnalysis] = useState<ProjectAnalysis | null>(
    null
  );

  const onFile = useCallback((f: File | null) => {
    setFile(f);
    if (f) {
      setPreviewAnalysis({
        genre: "visual",
        mood: "from your clip",
        pacing: "mixed",
        style_tags: ["uploaded media", "clip-first"],
      });
    } else {
      setPreviewAnalysis(null);
    }
  }, []);

  const submit = async () => {
    setError(null);
    const trimmed = text.trim();
    if (!trimmed && !file) {
      setError("Add a short brief or upload a clip to continue.");
      return;
    }
    setLoading(true);
    try {
      const inputText =
        trimmed ||
        `Uploaded video clip (${file?.name ?? "clip"}). Infer genre, mood, pacing, and editing style tags suitable for matching with pro editors.`;

      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputText }),
      });
      if (!analyzeRes.ok) throw new Error("Analyze failed");
      const analyzeJson = (await analyzeRes.json()) as {
        analysis: ProjectAnalysis;
        source?: string;
      };
      setPreviewAnalysis(analyzeJson.analysis);

      const matchRes = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project: analyzeJson.analysis, limit: 5 }),
      });
      if (!matchRes.ok) throw new Error("Match failed");
      const matchJson = (await matchRes.json()) as {
        matches: MatchSessionPayload["matches"];
      };

      const payload: MatchSessionPayload = {
        inputText,
        analysis: analyzeJson.analysis,
        matches: matchJson.matches,
        preferenceBoost: {},
        analyzeSource: analyzeJson.source,
        previewBaseUrl: DEMO_VIDEO_MP4,
      };
      sessionStorage.setItem(MATCH_SESSION_KEY, JSON.stringify(payload));
      router.push("/results");
    } catch {
      setError("Something went wrong. Try again in a moment.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-10 pb-24 md:pb-8">
      <section className="glass-panel rounded-[28px] p-6 md:p-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-text-muted">
              Filmmaker flow
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
              Find the right editor in under a minute
            </h1>
            <p className="mt-2 max-w-2xl text-text-muted">
              Describe your idea or drop a reference clip. We extract pacing,
              mood, and style tags, then surface a tight shortlist with match
              scores and plain-English rationale.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <WorkflowStrip
            active={loading ? "ai" : "input"}
            analysis={previewAnalysis}
          />
        </div>

        <div className="mt-10 flex flex-col gap-4">
          <label className="text-sm font-medium text-text-muted">
            Project brief
          </label>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (e.target.value.trim()) {
                setPreviewAnalysis(null);
              }
            }}
            rows={5}
            placeholder="e.g. Dark thriller teaser, 45s, slow burn with sudden hits — handheld interviews mixed with aerials…"
            className="w-full resize-y rounded-3xl border border-border bg-surface px-5 py-4 text-sm shadow-inner outline-none ring-accent/30 placeholder:text-text-muted focus:ring-4"
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-border bg-surface-muted px-4 py-3 text-sm font-medium text-text-muted hover:border-text-muted hover:text-text">
              <Upload className="h-4 w-4 shrink-0" />
              <span>
                {file ? file.name : "Upload a reference clip (optional)"}
              </span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => onFile(e.target.files?.[0] ?? null)}
              />
            </label>
            <button
              type="button"
              disabled={loading}
              onClick={submit}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-accent-contrast shadow-soft transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="h-4 w-4" />
              )}
              Find editors
            </button>
          </div>
          {error && (
            <p className="text-sm font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
