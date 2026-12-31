import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { supabase, READINESS_DOCS_BUCKET } from "@/lib/supabase";

export const runtime = "nodejs";

interface StoredDoc {
  category: string;
  fileName: string;
  filePath: string;
  mimeType: string;
}

/** Admin-only: download one document of an application
 *  (`?category=cv|essay|ielts`). The bucket is private, so files are only
 *  reachable through this route. */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "admin") return NextResponse.json({ error: "Admin role required" }, { status: 403 });

  const { id } = await params;
  const category = req.nextUrl.searchParams.get("category");
  const { data: row } = await supabase
    .from("ReadinessApplication")
    .select("documents")
    .eq("id", id)
    .maybeSingle();
  const doc = ((row?.documents ?? []) as StoredDoc[]).find((d) => d.category === category);
  if (!doc) return NextResponse.json({ error: "Dokumen tidak ditemukan." }, { status: 404 });

  const { data: file, error } = await supabase.storage
    .from(READINESS_DOCS_BUCKET)
    .download(doc.filePath);
  if (error || !file) {
    console.error("Readiness document download error:", error);
    return NextResponse.json({ error: "File tidak ditemukan." }, { status: 404 });
  }

  return new NextResponse(await file.arrayBuffer(), {
    status: 200,
    headers: {
      "Content-Type": doc.mimeType,
      // Always a download, never rendered in the admin's browser.
      "Content-Disposition": `attachment; filename="${doc.fileName.replace(/[^a-zA-Z0-9._-]/g, "_")}"`,
      "Cache-Control": "private, max-age=0, must-revalidate",
    },
  });
}
