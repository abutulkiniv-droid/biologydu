"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";

export function BookReader({
  bookSlug,
  labels,
}: {
  bookSlug: string;
  labels: { open: string; title: string; close: string; fallback: string; download: string };
}) {
  const [open, setOpen] = useState(false);
  const src = `/api/books/${bookSlug}/pdf`;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-brand-ink transition hover:bg-brand-strong"
      >
        <FileText className="h-4 w-4" />
        {labels.open}
      </button>

      {open ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black/70 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label={labels.title}>
          <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <FileText className="h-4 w-4 shrink-0 text-brand" />
                <p className="truncate text-sm font-semibold text-ink">{labels.title}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:text-brand"
                  aria-label={labels.download}
                  title={labels.download}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={src}
                  download
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:text-brand"
                  aria-label={labels.download}
                  title={labels.download}
                >
                  <Download className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:text-ink"
                  aria-label={labels.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-elevated">
              <iframe src={src} title={labels.title} className="h-full min-h-[60vh] w-full">
                <p className="p-6 text-sm text-muted">{labels.fallback}</p>
              </iframe>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
