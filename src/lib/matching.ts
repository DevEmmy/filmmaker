import type { Editor, EditorMatch, ProjectAnalysis } from "@/lib/types";

function norm(s: string) {
  return s.toLowerCase().trim();
}

function tokenSet(tags: string[]) {
  const set = new Set<string>();
  for (const t of tags) {
    for (const part of norm(t).split(/[\s,/]+/).filter(Boolean)) {
      set.add(part);
    }
  }
  return set;
}

function overlapScore(a: Set<string>, b: Set<string>) {
  if (a.size === 0 && b.size === 0) return 1;
  const union = new Set([...a, ...b]);
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / union.size;
}

function pacingCompatible(projectPacing: string, editorPacing: string) {
  const p = norm(projectPacing);
  const e = norm(editorPacing);
  if (p.includes("fast") && e === "fast") return true;
  if ((p.includes("slow") || p.includes("burn")) && e === "slow") return true;
  if (p.includes("cinematic") && e === "cinematic") return true;
  if (e === "mixed") return true;
  return false;
}

function genreMatch(projectGenre: string, editorGenres: string[]) {
  const g = norm(projectGenre);
  if (!g || g === "general" || g === "mixed") return false;
  return editorGenres.some((eg) => g.includes(norm(eg)) || norm(eg).includes(g));
}

export function scoreEditor(
  project: ProjectAnalysis,
  editor: Editor,
  preferenceBoost: Record<string, number> = {}
): number {
  const projectTags = new Set<string>([
    ...tokenSet(project.style_tags),
    ...tokenSet([project.genre, project.mood, project.pacing]),
  ]);
  const editorTags = new Set<string>([
    ...tokenSet(editor.tags),
    ...tokenSet(editor.strengths),
    ...tokenSet(editor.genres),
  ]);

  let score = overlapScore(projectTags, editorTags);
  if (pacingCompatible(project.pacing, editor.pacing)) score += 0.12;
  if (genreMatch(project.genre, editor.genres)) score += 0.1;
  score += (preferenceBoost[editor.id] ?? 0) * 0.08;
  return Math.min(1, score);
}

export function rankEditors(
  project: ProjectAnalysis,
  editors: Editor[],
  limit = 5,
  preferenceBoost: Record<string, number> = {}
): { editor: Editor; score: number }[] {
  return editors
    .map((editor) => ({
      editor,
      score: scoreEditor(project, editor, preferenceBoost),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function buildFallbackExplanation(
  project: ProjectAnalysis,
  editor: Editor
): string {
  const pacing =
    pacingCompatible(project.pacing, editor.pacing) &&
    `Similar pacing (${editor.pacing}) to your brief`;
  const genre =
    genreMatch(project.genre, editor.genres) &&
    `Experience in ${project.genre}-style edits`;
  const grade =
    editor.strengths.some((s) => norm(s).includes("color")) &&
    "Strong color grading and scene-to-scene consistency";
  const bits = [pacing, genre, grade].filter(Boolean) as string[];
  const tail =
    bits.length > 0
      ? bits.slice(0, 2).join(". ") + "."
      : `Overlap on tags like ${editor.tags.slice(0, 2).join(", ")}.`;
  return `This editor matches because: ${tail}`;
}

export function toEditorMatch(
  editor: Editor,
  score: number,
  explanation: string
): EditorMatch {
  return {
    editor,
    score,
    matchPercent: Math.round(Math.min(99, Math.max(62, score * 100))),
    explanation,
    displayTags: editor.tags.slice(0, 4),
  };
}
