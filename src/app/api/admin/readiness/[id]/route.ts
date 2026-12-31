import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { READINESS_STATUSES } from "@/lib/readiness";

/** Admin-only: move an application between received / in_review / sent. */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "admin") return NextResponse.json({ error: "Admin role required" }, { status: 403 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const status = READINESS_STATUSES.find((s) => s === body?.status);
  if (!status) return NextResponse.json({ error: "Status tidak valid." }, { status: 400 });

  const { data, error } = await supabase
    .from("ReadinessApplication")
    .update({ status, updatedAt: new Date().toISOString() })
    .eq("id", id)
    .select("id")
    .maybeSingle();
  if (error) {
    console.error("Readiness status update error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
  if (!data) return NextResponse.json({ error: "Tidak ditemukan." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
