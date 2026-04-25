import type { Editor, ProjectAnalysis } from "@/lib/types";

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";

async function chatJson<T>(
  apiKey: string,
  model: string,
  system: string,
  user: string
): Promise<T> {
  const res = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI error ${res.status}: ${err}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty OpenAI response");
  return JSON.parse(content) as T;
}

export async function openaiAnalyzeProject(
  apiKey: string,
  inputText: string
): Promise<ProjectAnalysis> {
  const system = `You are a film/video post supervisor. Given a creator brief (or transcript hint), output JSON with keys: genre (short slug), mood (short phrase), pacing (one of: fast, slow burn, cinematic, mixed), style_tags (array of 3-6 short tags like cinematic, youtube vlog, etc.). Be concise.`;
  const user = `Brief:\n"""${inputText.slice(0, 4000)}"""`;
  return chatJson<ProjectAnalysis>(apiKey, "gpt-4o-mini", system, user);
}

export async function openaiExplainMatches(
  apiKey: string,
  project: ProjectAnalysis,
  editors: Editor[]
): Promise<Record<string, string>> {
  const payload = {
    project,
    editors: editors.map((e) => ({
      id: e.id,
      name: e.name,
      tags: e.tags,
      strengths: e.strengths,
      pacing: e.pacing,
      genres: e.genres,
    })),
  };
  const system = `For each editor, write exactly 2 sentences explaining why they fit the project. Return JSON: { "explanations": { "<editorId>": "..." } }`;
  const user = JSON.stringify(payload);
  const parsed = await chatJson<{ explanations: Record<string, string> }>(
    apiKey,
    "gpt-4o-mini",
    system,
    user
  );
  return parsed.explanations ?? {};
}
