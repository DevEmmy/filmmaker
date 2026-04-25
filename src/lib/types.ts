export type PacingLabel = "fast" | "slow" | "cinematic" | "mixed";

export type Editor = {
  id: string;
  name: string;
  bio: string;
  tags: string[];
  strengths: string[];
  sampleVideos: string[];
  pacing: PacingLabel;
  genres: string[];
  /** Preset for fake style preview */
  previewStyle: "cinematic" | "youtube" | "documentary";
};

export type ProjectAnalysis = {
  genre: string;
  mood: string;
  pacing: string;
  style_tags: string[];
};

export type Project = {
  id: string;
  inputText: string;
  tags: string[];
  mood: string;
  pacing: string;
};

export type EditorMatch = {
  editor: Editor;
  score: number;
  matchPercent: number;
  explanation: string;
  displayTags: string[];
};

export type SwipePreference = {
  editorId: string;
  liked: boolean;
};
