import type { EditorMatch, ProjectAnalysis } from "@/lib/types";

export const MATCH_SESSION_KEY = "filmmaker-match-session-v1";

export type MatchSessionPayload = {
  inputText: string;
  analysis: ProjectAnalysis;
  matches: EditorMatch[];
  preferenceBoost: Record<string, number>;
  analyzeSource?: string;
  /** URL used in style preview “before” column */
  previewBaseUrl: string;
};
