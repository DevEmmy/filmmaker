import type { Editor } from "@/lib/types";

export function bestForBlurb(editor: Editor): string {
  const genres = editor.genres.join(", ");
  const strengths = editor.strengths.slice(0, 2).join(" and ");
  return `Best for ${genres} projects where ${strengths} matter most.`;
}
