import type { Editor } from "@/lib/types";

export type PreviewPreset = Editor["previewStyle"];

export function previewVideoStyle(preset: PreviewPreset): {
  filter: string;
  playbackRate: number;
  label: string;
} {
  switch (preset) {
    case "cinematic":
      return {
        filter:
          "brightness(0.88) contrast(1.12) saturate(0.92) sepia(0.06)",
        playbackRate: 0.88,
        label: "Cinematic grade · slightly slower rhythm",
      };
    case "youtube":
      return {
        filter: "brightness(1.06) contrast(1.05) saturate(1.18)",
        playbackRate: 1.12,
        label: "YouTube polish · brighter, snappier feel",
      };
    case "documentary":
      return {
        filter: "brightness(0.96) contrast(1.02) saturate(0.85)",
        playbackRate: 0.98,
        label: "Documentary naturalism · restrained saturation",
      };
    default:
      return {
        filter: "none",
        playbackRate: 1,
        label: "Original",
      };
  }
}
