import { NextResponse } from "next/server";
import { heuristicAnalyze } from "@/lib/heuristic-analyze";
import { openaiAnalyzeProject } from "@/lib/ai-openai";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const inputText = String(body.inputText ?? "");
    const apiKey = process.env.OPENAI_API_KEY;

    if (apiKey && inputText.trim()) {
      try {
        const analysis = await openaiAnalyzeProject(apiKey, inputText);
        return NextResponse.json({ analysis, source: "openai" });
      } catch {
        /* fall through */
      }
    }

    const analysis = heuristicAnalyze(inputText);
    return NextResponse.json({ analysis, source: "heuristic" });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
