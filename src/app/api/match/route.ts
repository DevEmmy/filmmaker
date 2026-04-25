import { NextResponse } from "next/server";
import { EDITORS } from "@/data/editors";
import {
  buildFallbackExplanation,
  rankEditors,
  toEditorMatch,
} from "@/lib/matching";
import type { ProjectAnalysis } from "@/lib/types";
import { openaiExplainMatches } from "@/lib/ai-openai";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const project = body.project as ProjectAnalysis;
    const preferenceBoost = (body.preferenceBoost ?? {}) as Record<
      string,
      number
    >;
    const limit = Math.min(8, Math.max(3, Number(body.limit) || 5));

    if (!project || typeof project.genre !== "string") {
      return NextResponse.json(
        { error: "Missing project analysis" },
        { status: 400 }
      );
    }

    const ranked = rankEditors(project, EDITORS, limit, preferenceBoost);
    const apiKey = process.env.OPENAI_API_KEY;
    let explanations: Record<string, string> = {};

    if (apiKey && ranked.length) {
      try {
        explanations = await openaiExplainMatches(
          apiKey,
          project,
          ranked.map((r) => r.editor)
        );
      } catch {
        explanations = {};
      }
    }

    const matches = ranked.map(({ editor, score }) =>
      toEditorMatch(
        editor,
        score,
        explanations[editor.id] ?? buildFallbackExplanation(project, editor)
      )
    );

    return NextResponse.json({ matches, project });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
