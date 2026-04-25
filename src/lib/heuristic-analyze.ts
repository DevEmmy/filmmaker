import type { ProjectAnalysis } from "@/lib/types";

const GENRE_WORDS: Record<string, string[]> = {
  thriller: ["thriller", "tension", "suspense", "twist", "noir", "stalk"],
  action: ["action", "chase", "fight", "explosion", "stunt"],
  comedy: ["comedy", "funny", "sketch", "humor", "laugh"],
  documentary: ["documentary", "interview", "real", "archive", "verite"],
  music: ["music video", "mv", "band", "performance", "concert"],
  corporate: ["corporate", "brand", "product", "explainer", "saas"],
  drama: ["drama", "character", "emotional", "intimate"],
  horror: ["horror", "scary", "haunted", "blood"],
  lifestyle: ["vlog", "lifestyle", "travel", "day in the life"],
};

function detectGenre(text: string): string {
  const t = text.toLowerCase();
  for (const [genre, keys] of Object.entries(GENRE_WORDS)) {
    if (keys.some((k) => t.includes(k))) return genre;
  }
  if (t.includes("youtube") || t.includes("short")) return "lifestyle";
  return "general";
}

function detectMood(text: string): string {
  const t = text.toLowerCase();
  if (/(dark|moody|grit|bleak)/.test(t)) return "dark, grounded";
  if (/(bright|fun|upbeat|energetic)/.test(t)) return "bright, energetic";
  if (/(romantic|soft|warm)/.test(t)) return "warm, intimate";
  return "balanced, versatile";
}

function detectPacing(text: string): string {
  const t = text.toLowerCase();
  if (/(fast|quick|snappy|punchy|tiktok|reels)/.test(t)) return "fast";
  if (/(slow|contemplative|long take|burn)/.test(t)) return "slow burn";
  if (/(cinematic|film|trailer|epic)/.test(t)) return "cinematic";
  return "mixed";
}

function styleTags(text: string, genre: string, pacing: string): string[] {
  const t = text.toLowerCase();
  const tags = new Set<string>();
  tags.add(genre);
  if (pacing.includes("fast")) tags.add("fast pacing");
  if (pacing.includes("slow")) tags.add("slow burn");
  if (pacing.includes("cinematic")) tags.add("cinematic");
  if (t.includes("color")) tags.add("color-forward");
  if (t.includes("vlog") || t.includes("youtube")) tags.add("youtube style");
  if (t.includes("trailer")) tags.add("trailer energy");
  return [...tags].slice(0, 6);
}

export function heuristicAnalyze(inputText: string): ProjectAnalysis {
  const trimmed = inputText.trim() || "General edit with flexible tone.";
  const genre = detectGenre(trimmed);
  const mood = detectMood(trimmed);
  const pacing = detectPacing(trimmed);
  return {
    genre,
    mood,
    pacing,
    style_tags: styleTags(trimmed, genre, pacing),
  };
}
