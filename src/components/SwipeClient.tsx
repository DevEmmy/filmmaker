"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import type { EditorMatch, ProjectAnalysis } from "@/lib/types";
import {
  MATCH_SESSION_KEY,
  type MatchSessionPayload,
} from "@/lib/session-types";

export function SwipeClient() {
  const router = useRouter();
  const [project, setProject] = useState<ProjectAnalysis | null>(null);
  const [matches, setMatches] = useState<EditorMatch[]>([]);
  const [boost, setBoost] = useState<Record<string, number>>({});
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      const raw = sessionStorage.getItem(MATCH_SESSION_KEY);
      if (!raw) {
        router.replace("/");
        return;
      }
      try {
        const p = JSON.parse(raw) as MatchSessionPayload;
        setProject(p.analysis);
        setMatches(p.matches);
        setBoost(p.preferenceBoost ?? {});
      } catch {
        router.replace("/");
        return;
      }
      setReady(true);
    });
  }, [router]);

  const current = matches[index];

  const resort = useCallback(
    async (nextBoost: Record<string, number>) => {
      if (!project) return;
      setLoading(true);
      try {
        const res = await fetch("/api/match", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project,
            preferenceBoost: nextBoost,
            limit: matches.length || 5,
          }),
        });
        const data = (await res.json()) as { matches: EditorMatch[] };
        setMatches(data.matches);
        setIndex(0);
        const stored = sessionStorage.getItem(MATCH_SESSION_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as MatchSessionPayload;
          parsed.matches = data.matches;
          parsed.preferenceBoost = nextBoost;
          sessionStorage.setItem(MATCH_SESSION_KEY, JSON.stringify(parsed));
        }
      } finally {
        setLoading(false);
      }
    },
    [project, matches.length]
  );

  const act = async (liked: boolean) => {
    if (!current) return;
    const nextBoost = { ...boost };
    if (liked) {
      nextBoost[current.editor.id] = (nextBoost[current.editor.id] ?? 0) + 1;
      setBoost(nextBoost);
      await resort(nextBoost);
    } else {
      setIndex((i) => (i + 1 >= matches.length ? 0 : i + 1));
    }
  };

  const clip = useMemo(
    () => current?.editor.sampleVideos[0] ?? "",
    [current]
  );

  if (!ready || !project) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-text-muted">
        Loading swipe deck…
      </div>
    );
  }

  if (!current) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-text-muted">
        <p>No editors in this session.</p>
        <Link href="/" className="text-sm font-medium text-text hover:underline">
          Start from home
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-28 md:pb-8">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/results"
          className="text-sm font-medium text-text-muted hover:text-text"
        >
          ← Back to cards
        </Link>
        {loading && (
          <span className="text-xs text-text-muted">Updating order…</span>
        )}
      </div>

      <div className="glass-panel relative mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col overflow-hidden rounded-[32px]">
        <div className="relative flex-1 bg-black">
          <video
            key={clip}
            src={clip}
            className="h-full min-h-[55vh] w-full object-cover"
            playsInline
            controls
            loop
            autoPlay
            muted
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h2 className="text-2xl font-bold text-white">
              {current.editor.name}
            </h2>
            <p className="mt-1 line-clamp-2 text-sm text-white/80">
              {current.editor.bio}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {current.displayTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-6 border-t border-border bg-surface-muted px-6 py-5">
          <button
            type="button"
            onClick={() => act(false)}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface text-text-muted shadow-sm hover:text-text"
            aria-label="Skip"
          >
            <ThumbsDown className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => act(true)}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-contrast shadow-soft hover:opacity-90"
            aria-label="Save"
          >
            <ThumbsUp className="h-7 w-7" />
          </button>
        </div>
      </div>
    </div>
  );
}
