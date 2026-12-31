import { NextRequest, NextResponse } from "next/server";
import { supabase, READINESS_DOCS_BUCKET } from "@/lib/supabase";
import { sniffDocument, sanitizeBaseName } from "@/lib/doc-sniff";
import { DOC_CATEGORIES, MAX_DOC_SIZE, type DocCategory } from "@/lib/readiness";

interface StoredDoc {
  category: DocCategory;
  fileName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
}

/** Public, but bound to the token returned when the application was created.
 *  One file per request, one file per category. */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const formData = await req.formData().catch(() => null);
  const file = formData?.get("file");
  const category = formData?.get("category");
  const token = formData?.get("token");

  if (
    !(file instanceof File) ||
    typeof token !== "string" ||
    !DOC_CATEGORIES.includes(category as DocCategory)
  ) {
    return NextResponse.json({ error: "Data tidak lengkap." }, { status: 400 });
  }
  if (file.size > MAX_DOC_SIZE) {
    return NextResponse.json({ error: "File terlalu besar, maksimum 4 MB." }, { status: 400 });
  }

  const { data: application } = await supabase
    .from("ReadinessApplication")
    .select("uploadToken, documents")
    .eq("id", id)
    .maybeSingle();
  if (!application || application.uploadToken !== token) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 403 });
  }
  const documents = (application.documents ?? []) as StoredDoc[];
  if (documents.some((d) => d.category === category)) {
    return NextResponse.json({ error: "Dokumen ini sudah diunggah." }, { status: 409 });
  }

  // Real type from magic bytes; the client's file.type/name are not trusted.
  const bytes = await file.arrayBuffer();
  const sniffed = sniffDocument(new Uint8Array(bytes));
  if (!sniffed || sniffed.ext === "txt") {
    return NextResponse.json(
      { error: "Tipe file tidak didukung. Gunakan PDF, Word, atau gambar." },
      { status: 400 },
    );
  }

  const fileName = `${sanitizeBaseName(file.name)}.${sniffed.ext}`;
  const filePath = `${id}/${category}-${Date.now()}.${sniffed.ext}`;
  const { error: uploadError } = await supabase.storage
    .from(READINESS_DOCS_BUCKET)
    .upload(filePath, Buffer.from(bytes), { contentType: sniffed.contentType, upsert: false });
  if (uploadError) {
    console.error("Readiness document upload error:", uploadError);
    return NextResponse.json({ error: "File belum terunggah. Coba lagi." }, { status: 500 });
  }

  const { error: updateError } = await supabase
    .from("ReadinessApplication")
    .update({
      documents: [
        ...documents,
        { category, fileName, filePath, fileSize: file.size, mimeType: sniffed.contentType },
      ],
      updatedAt: new Date().toISOString(),
    })
    .eq("id", id);
  if (updateError) {
    console.error("Readiness document record error:", updateError);
    return NextResponse.json({ error: "File belum tercatat. Coba lagi." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
