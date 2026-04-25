"use client";

import { Cpu, Sparkles, Upload } from "lucide-react";
import type { ProjectAnalysis } from "@/lib/types";

type Step = "input" | "ai" | "matches";

export function WorkflowStrip({
  active,
  analysis,
}: {
  active: Step;
  analysis?: ProjectAnalysis | null;
}) {
  const cols = [
    {
      id: "input" as const,
      title: "Your brief",
      icon: Upload,
      body: analysis
        ? `${analysis.genre} · ${analysis.pacing}`
        : "Script or clip in",
    },
    {
      id: "ai" as const,
      title: "AI extraction",
      icon: Cpu,
      body: analysis
        ? analysis.style_tags.slice(0, 3).join(" · ")
        : "Genre, mood, pacing",
    },
    {
      id: "matches" as const,
      title: "Editor matches",
      icon: Sparkles,
      body: "Ranked shortlist",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cols.map((col, i) => {
        const Icon = col.icon;
        const isActive = active === col.id;
        return (
          <div key={col.id} className="relative">
            {i < cols.length - 1 && (
              <div
                className="pointer-events-none absolute right-[-10px] top-1/2 z-0 hidden h-px w-5 -translate-y-1/2 bg-border md:block"
                aria-hidden
              />
            )}
            <div
              className={`relative z-10 flex flex-col gap-2 rounded-3xl border p-5 transition ${
                isActive
                  ? "border-accent bg-accent text-accent-contrast shadow-soft"
                  : "border-border bg-surface-muted text-text"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                    isActive
                      ? "bg-white/15 text-accent-contrast"
                      : "bg-surface text-text-muted"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide ${
                      isActive ? "text-accent-contrast/80" : "text-text-muted"
                    }`}
                  >
                    Step {i + 1}
                  </p>
                  <p className="font-semibold">{col.title}</p>
                </div>
              </div>
              <p
                className={`text-sm ${
                  isActive ? "text-accent-contrast/90" : "text-text-muted"
                }`}
              >
                {col.body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
