"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { WorkflowStrip } from "./WorkflowStrip";
import { EditorMatchCard } from "./EditorMatchCard";
import { StylePreviewModal } from "./StylePreviewModal";
import { JourneyDonut } from "./JourneyDonut";
import { TagPill } from "./TagPill";
import { KnowledgeTable } from "./KnowledgeTable";
import type { Editor } from "@/lib/types";
import {
  MATCH_SESSION_KEY,
  type MatchSessionPayload,
} from "@/lib/session-types";

export function ResultsClient() {
  const router = useRouter();
  const [payload, setPayload] = useState<MatchSessionPayload | null>(null);
  const [preview, setPreview] = useState<{
    editor: Editor;
  } | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      const raw = sessionStorage.getItem(MATCH_SESSION_KEY);
      if (!raw) {
        router.replace("/");
        return;
      }
      try {
        setPayload(JSON.parse(raw) as MatchSessionPayload);
      } catch {
        router.replace("/");
      }
    });
  }, [router]);

  if (!payload) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-text-muted">
        Loading your journey…
      </div>
    );
  }

  const avgMatch = payload.matches.length
    ? Math.round(
        payload.matches.reduce((s, m) => s + m.matchPercent, 0) /
          payload.matches.length
      )
    : 0;

  return (
    <div className="flex flex-col gap-8 pb-24 md:pb-8">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-text-muted hover:text-text"
      >
        <ArrowLeft className="h-4 w-4" />
        New search
      </Link>

      <section className="glass-panel rounded-[28px] p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              Project understood
            </p>
            <h1 className="mt-1 text-2xl font-bold md:text-3xl">
              Editors matched to your brief
            </h1>
            <p className="mt-2 text-sm text-text-muted line-clamp-3">
              {payload.inputText}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <TagPill variant="blue">{payload.analysis.genre}</TagPill>
              <TagPill>{payload.analysis.pacing}</TagPill>
              <TagPill variant="red">{payload.analysis.mood}</TagPill>
              {payload.analysis.style_tags.map((t) => (
                <TagPill key={t}>{t}</TagPill>
              ))}
            </div>
            {payload.analyzeSource && (
              <p className="mt-3 text-xs text-text-muted">
                Analysis source: {payload.analyzeSource}
              </p>
            )}
          </div>
          <JourneyDonut
            matchPercent={avgMatch}
            label="Average shortlist fit (demo scoring)"
          />
        </div>
        <div className="mt-8">
          <WorkflowStrip
            active="matches"
            analysis={payload.analysis}
            completedSteps={["input", "ai"]}
          />
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold">Top editors</h2>
          <Link
            href="/swipe"
            className="text-sm font-medium text-text-muted underline-offset-4 hover:text-text hover:underline"
          >
            Try swipe mode →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {payload.matches.map((m, i) => (
            <EditorMatchCard
              key={m.editor.id}
              match={m}
              highlight={i === 0}
              onPreview={() => setPreview({ editor: m.editor })}
            />
          ))}
        </div>
      </section>

      <KnowledgeTable />

      <StylePreviewModal
        open={!!preview}
        onClose={() => setPreview(null)}
        videoUrl={payload.previewBaseUrl}
        editor={preview?.editor ?? null}
      />
    </div>
  );
}
