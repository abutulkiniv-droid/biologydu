import { NextResponse } from "next/server";
import { getBookBySlug } from "@/lib/content/repository";
import { readLocalPdf } from "@/lib/library/store";
import { createServiceSupabaseClient } from "@/lib/supabase/service";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book || !book.pdfPath) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  if (book.pdfPath.startsWith("local:")) {
    const file = await readLocalPdf(book.pdfPath);
    if (!file) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    return new NextResponse(new Blob([file as BlobPart], { type: "application/pdf" }), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${book.slug}.pdf"`,
        "Cache-Control": "private, max-age=0, must-revalidate",
      },
    });
  }

  const supabase = createServiceSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "storage_not_configured" }, { status: 503 });
  }

  const { data, error } = await supabase.storage.from("book-pdfs").createSignedUrl(book.pdfPath, 60 * 10);
  if (error || !data?.signedUrl) {
    return NextResponse.json({ error: "signed_url_failed" }, { status: 502 });
  }

  return NextResponse.redirect(data.signedUrl, { headers: { "Cache-Control": "no-store" } });
}
