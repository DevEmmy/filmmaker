import type { Editor } from "@/lib/types";

const SAMPLE =
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
const SAMPLE2 =
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";
const SAMPLE3 =
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4";

export const EDITORS: Editor[] = [
  {
    id: "ed-1",
    name: "Maya Chen",
    bio: "Trailer editor with a love for tension, negative space, and sound design that hits before the cut.",
    tags: ["fast cuts", "thriller pacing", "cinematic color", "sound design"],
    strengths: ["color grading", "story pacing", "trailers"],
    sampleVideos: [SAMPLE, SAMPLE2],
    pacing: "fast",
    genres: ["thriller", "action", "horror"],
    previewStyle: "cinematic",
  },
  {
    id: "ed-2",
    name: "Jordan Ellis",
    bio: "YouTube and branded content specialist—punchy hooks, retention-first structure, and bright polish.",
    tags: ["youtube style", "talking head", "dynamic titles", "snappy pacing"],
    strengths: ["retention editing", "motion graphics", "comedy timing"],
    sampleVideos: [SAMPLE2, SAMPLE3],
    pacing: "fast",
    genres: ["comedy", "lifestyle", "education"],
    previewStyle: "youtube",
  },
  {
    id: "ed-3",
    name: "Sam Rivera",
    bio: "Documentary and interview-led pieces with a calm rhythm and respect for the subject.",
    tags: ["slow burn", "interview", "natural grade", "minimal music"],
    strengths: ["interview cutting", "archival storytelling", "tone control"],
    sampleVideos: [SAMPLE3, SAMPLE],
    pacing: "slow",
    genres: ["documentary", "drama", "podcast"],
    previewStyle: "documentary",
  },
  {
    id: "ed-4",
    name: "Avery Brooks",
    bio: "Music videos and fashion—experimental transitions, film grain, and bold color decisions.",
    tags: ["experimental", "film grain", "music video", "bold color"],
    strengths: ["creative transitions", "color grading", "rhythm to music"],
    sampleVideos: [SAMPLE, SAMPLE3],
    pacing: "cinematic",
    genres: ["music", "fashion", "experimental"],
    previewStyle: "cinematic",
  },
  {
    id: "ed-5",
    name: "Riley Park",
    bio: "Corporate and product explainers that stay human—clear structure without feeling sterile.",
    tags: ["explainer", "clean graphics", "modular b-roll", "professional"],
    strengths: ["clarity", "graphics integration", "pacing for learning"],
    sampleVideos: [SAMPLE2, SAMPLE],
    pacing: "mixed",
    genres: ["education", "corporate", "tech"],
    previewStyle: "youtube",
  },
  {
    id: "ed-6",
    name: "Noah Kim",
    bio: "Short films and moody narratives—loves handheld energy and low-key lighting.",
    tags: ["indie film", "handheld", "moody grade", "character-driven"],
    strengths: ["performance edits", "scene economy", "dark scenes"],
    sampleVideos: [SAMPLE3, SAMPLE2],
    pacing: "cinematic",
    genres: ["drama", "thriller", "indie"],
    previewStyle: "cinematic",
  },
];
