"use client";

import { Check, Cpu, Sparkles, Upload } from "lucide-react";
import type { ProjectAnalysis } from "@/lib/types";

export type WorkflowStep = "input" | "ai" | "matches";

export function WorkflowStrip({
  active,
  analysis,
  completedSteps,
}: {
  active: WorkflowStep;
  analysis?: ProjectAnalysis | null;
  /** Steps shown as done (e.g. first two columns on the results screen) */
  completedSteps?: WorkflowStep[];
}) {
  const done = (id: WorkflowStep) => completedSteps?.includes(id) ?? false;

  const bodyFor = (id: WorkflowStep): string => {
    if (id === "input") {
      return analysis
        ? `${analysis.genre} · ${analysis.pacing}`
        : "Script or clip in";
    }
    if (id === "ai") {
      if (active === "ai" && !analysis) return "Analyzing your brief…";
      return analysis
        ? analysis.style_tags.slice(0, 3).join(" · ")
        : "Genre, mood, pacing";
    }
    return "Ranked shortlist";
  };

  const cols = [
    { id: "input" as const, title: "Your brief", icon: Upload },
    { id: "ai" as const, title: "AI extraction", icon: Cpu },
    { id: "matches" as const, title: "Editor matches", icon: Sparkles },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cols.map((col, i) => {
        const Icon = col.icon;
        const isActive = active === col.id;
        const isComplete = done(col.id) && !isActive;
        const body = bodyFor(col.id);

        const surface = isActive
          ? "border-accent bg-accent text-accent-contrast shadow-soft"
          : isComplete
            ? "border-emerald-500/35 bg-emerald-500/10 text-text dark:border-emerald-400/30 dark:bg-emerald-400/10"
            : "border-border bg-surface-muted text-text";

        const iconWrap = isActive
          ? "bg-white/15 text-accent-contrast"
          : isComplete
            ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
            : "bg-surface text-text-muted";

        return (
          <div key={col.id} className="relative">
            {i < cols.length - 1 && (
              <div
                className="pointer-events-none absolute right-[-10px] top-1/2 z-0 hidden h-px w-5 -translate-y-1/2 bg-border md:block"
                aria-hidden
              />
            )}
            <div
              className={`relative z-10 flex flex-col gap-2 rounded-3xl border p-5 transition ${surface}`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl ${iconWrap}`}
                >
                  {isComplete ? (
                    <Check className="h-5 w-5" aria-hidden />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                </span>
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide ${
                      isActive
                        ? "text-accent-contrast/80"
                        : isComplete
                          ? "text-emerald-800/80 dark:text-emerald-100/80"
                          : "text-text-muted"
                    }`}
                  >
                    Step {i + 1}
                  </p>
                  <p className="font-semibold">{col.title}</p>
                </div>
              </div>
              <p
                className={`text-sm ${
                  isActive
                    ? "text-accent-contrast/90"
                    : isComplete
                      ? "text-emerald-900/85 dark:text-emerald-50/90"
                      : "text-text-muted"
                }`}
              >
                {body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
