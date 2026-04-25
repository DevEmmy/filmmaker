"use client";

import { useEffect, useMemo, useRef } from "react";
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
    () =>
      previewVideoStyle(
        editor?.previewStyle ?? "cinematic"
      ),
    [editor?.previewStyle]
  );

  useEffect(() => {
    if (!open || !editor) return;
    const b = beforeRef.current;
    const a = afterRef.current;
    if (!b || !a) return;
    a.playbackRate = preset.playbackRate;
    const sync = () => {
      if (Math.abs(a.currentTime - b.currentTime) > 0.15) {
        a.currentTime = b.currentTime;
      }
    };
    b.addEventListener("timeupdate", sync);
    return () => b.removeEventListener("timeupdate", sync);
  }, [open, editor, preset.playbackRate]);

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
              Before
            </p>
            <div className="overflow-hidden rounded-2xl border border-border bg-black">
              <video
                ref={beforeRef}
                src={videoUrl}
                className="aspect-video w-full object-cover"
                controls
                playsInline
                loop
                muted
              />
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Simulated after
            </p>
            <div className="overflow-hidden rounded-2xl border border-border bg-black">
              <video
                ref={afterRef}
                src={videoUrl}
                className="aspect-video w-full object-cover"
                style={{
                  filter: preset.filter,
                }}
                controls
                playsInline
                loop
                muted
              />
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-text-muted">
          Demo transformation using CSS filters and playback speed — not final
          picture lock.
        </p>
      </div>
    </div>
  );
}
