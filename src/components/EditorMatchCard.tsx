"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import type { EditorMatch } from "@/lib/types";
import { TagPill } from "./TagPill";

export function EditorMatchCard({
  match,
  onPreview,
  highlight,
}: {
  match: EditorMatch;
  onPreview: () => void;
  highlight?: boolean;
}) {
  const { editor, matchPercent, explanation, displayTags } = match;
  const thumb = editor.sampleVideos[0];

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl border transition ${
        highlight
          ? "border-accent bg-accent text-accent-contrast shadow-soft"
          : "border-border bg-surface-muted"
      }`}
    >
      <div className="relative aspect-video w-full bg-black">
        <video
          src={thumb}
          className="h-full w-full object-cover opacity-90"
          muted
          playsInline
          loop
          preload="auto"
          controls
          autoPlay={!!highlight}
        />
        <div
          className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
            highlight
              ? "bg-white text-accent"
              : "bg-accent text-accent-contrast"
          }`}
        >
          {matchPercent}% match
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold">{editor.name}</h3>
            <p
              className={`mt-1 line-clamp-2 text-sm ${
                highlight ? "text-accent-contrast/85" : "text-text-muted"
              }`}
            >
              {editor.bio}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {displayTags.map((t) => (
            <TagPill key={t} variant={highlight ? "blue" : "neutral"}>
              {t}
            </TagPill>
          ))}
        </div>
        <div
          className={`rounded-2xl border p-3 text-sm leading-relaxed ${
            highlight
              ? "border-white/20 bg-white/10"
              : "border-border bg-surface"
          }`}
        >
          <span className="font-medium">Why this match — </span>
          {explanation}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={onPreview}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
              highlight
                ? "bg-white text-accent hover:bg-white/90"
                : "bg-accent text-accent-contrast hover:opacity-90"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Preview style
          </button>
          <Link
            href={`/editors/${editor.id}`}
            className={`inline-flex items-center justify-center rounded-2xl border px-4 py-2.5 text-sm font-medium ${
              highlight
                ? "border-white/30 text-accent-contrast hover:bg-white/10"
                : "border-border hover:bg-surface"
            }`}
          >
            Profile
          </Link>
        </div>
      </div>
    </article>
  );
}
