import Link from "next/link";
import { notFound } from "next/navigation";
import { EDITORS } from "@/data/editors";
import { bestForBlurb } from "@/lib/editor-profile";
import { TagPill } from "@/components/TagPill";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return EDITORS.map((e) => ({ id: e.id }));
}

export default async function EditorProfilePage({ params }: Props) {
  const { id } = await params;
  const editor = EDITORS.find((e) => e.id === id);
  if (!editor) notFound();

  return (
    <div className="flex flex-col gap-8 pb-24 md:pb-8">
      <Link
        href="/results"
        className="text-sm font-medium text-text-muted hover:text-text"
      >
        ← Back to matches
      </Link>

      <section className="glass-panel overflow-hidden rounded-[28px]">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="relative aspect-video bg-black md:min-h-[320px]">
            <video
              src={editor.sampleVideos[0]}
              className="h-full w-full object-cover"
              muted
              playsInline
              loop
              autoPlay
            />
          </div>
          <div className="flex flex-col justify-center gap-4 p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              Editor profile
            </p>
            <h1 className="text-3xl font-bold tracking-tight">{editor.name}</h1>
            <p className="text-text-muted">{editor.bio}</p>
            <div className="flex flex-wrap gap-2">
              {editor.tags.map((t) => (
                <TagPill key={t}>{t}</TagPill>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-text-muted">
            Best for
          </h2>
          <p className="mt-3 text-base leading-relaxed">{bestForBlurb(editor)}</p>
        </div>
        <div className="glass-panel rounded-3xl p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-text-muted">
            Strengths
          </h2>
          <ul className="mt-3 list-inside list-disc space-y-2 text-text-muted">
            {editor.strengths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Sample clips</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {editor.sampleVideos.map((url) => (
            <div
              key={url}
              className="overflow-hidden rounded-3xl border border-border bg-black"
            >
              <video
                src={url}
                className="aspect-video w-full object-cover"
                controls
                playsInline
                loop
                muted
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
