"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { X } from "lucide-react";
import type { Editor } from "@/lib/types";
import { previewVideoStyle } from "@/lib/preview-styles";

export function StylePreviewModal({
  open,
  onClose,
  videoUrl,
  editor,
}: {
  open: boolean;
  onClose: () => void;
  videoUrl: string;
  editor: Editor | null;
}) {
  const beforeRef = useRef<HTMLVideoElement>(null);
  const afterRef = useRef<HTMLVideoElement>(null);

  const preset = useMemo(
    () => previewVideoStyle(editor?.previewStyle ?? "cinematic"),
    [editor?.previewStyle]
  );

  useLayoutEffect(() => {
    if (!open || !editor) return;

    const before = beforeRef.current;
    const after = afterRef.current;
    if (!before || !after) return;

    after.playbackRate = preset.playbackRate;

    const syncTime = () => {
      if (Math.abs(after.currentTime - before.currentTime) > 0.08) {
        after.currentTime = before.currentTime;
      }
    };

    const mirrorPlay = () => {
      after.playbackRate = preset.playbackRate;
      void after.play().catch(() => {});
    };

    const mirrorPause = () => {
      after.pause();
    };

    before.addEventListener("timeupdate", syncTime);
    before.addEventListener("play", mirrorPlay);
    before.addEventListener("pause", mirrorPause);

    before.muted = true;
    after.muted = true;
    before.load();
    after.load();

    void before.play().then(mirrorPlay).catch(() => {});

    return () => {
      before.removeEventListener("timeupdate", syncTime);
      before.removeEventListener("play", mirrorPlay);
      before.removeEventListener("pause", mirrorPause);
      before.pause();
      after.pause();
    };
  }, [open, editor, videoUrl, preset.playbackRate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !editor) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-title"
    >
      <div className="glass-panel max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-surface p-6 shadow-soft">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="preview-title" className="text-lg font-semibold">
              Style preview · {editor.name}
            </h2>
            <p className="mt-1 text-sm text-text-muted">{preset.label}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border hover:bg-surface-muted"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Before (use controls to scrub)
            </p>
            <div className="overflow-hidden rounded-2xl border border-border bg-black">
              <video
                key={`before-${videoUrl}-${editor.id}`}
                ref={beforeRef}
                src={videoUrl}
                className="aspect-video w-full object-cover"
                controls
                playsInline
                preload="auto"
                loop
                muted
              />
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Simulated after (mirrors left)
            </p>
            <div
              className="overflow-hidden rounded-2xl border border-border bg-black"
              style={{ filter: preset.filter }}
            >
              <video
                key={`after-${videoUrl}-${editor.id}`}
                ref={afterRef}
                src={videoUrl}
                className="aspect-video w-full object-cover"
                playsInline
                preload="auto"
                loop
                muted
                tabIndex={-1}
                aria-hidden
              />
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-text-muted">
          Left player drives playback; right side mirrors with demo grade +
          speed. Filter is on the wrapper so decoding stays stable.
        </p>
      </div>
    </div>
  );
}
