import fs from "node:fs";
import path from "node:path";
import { Headphones } from "lucide-react";
import type { Locale } from "@/i18n/types";

export function lessonAudioSrc(slug: string, locale: Locale): string | null {
  const file = path.join(process.cwd(), "public", "audio", "lessons", `${slug}.${locale}.mp3`);
  try {
    return fs.existsSync(file) ? `/audio/lessons/${slug}.${locale}.mp3` : null;
  } catch {
    return null;
  }
}

export function AudioLesson({ src, title, note }: { src: string; title: string; note: string }) {
  return (
    <section className="mt-8 rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
          <Headphones className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-[14px] font-semibold text-ink">{title}</h2>
          <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{note}</p>
        </div>
      </div>
      <audio controls preload="none" src={src} className="mt-4 w-full" />
    </section>
  );
}
