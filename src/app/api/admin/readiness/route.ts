import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

/** Admin-only: every readiness application, newest first. The upload token
 *  and storage paths stay on the server. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "admin") return NextResponse.json({ error: "Admin role required" }, { status: 403 });

  const { data, error } = await supabase
    .from("ReadinessApplication")
    .select(
      "id, fullName, whatsappNumber, email, lastEducation, targetCountry, targetCampus, plannedIntake, linkedinUrl, scholarshipPlan, interest, documents, status, createdAt",
    )
    .order("createdAt", { ascending: false })
    .limit(500);
  if (error) {
    console.error("Readiness list error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }

  const applications = (data ?? []).map((row) => ({
    ...row,
    documents: ((row.documents ?? []) as { category: string; fileName: string; fileSize: number }[]).map(
      (d) => ({ category: d.category, fileName: d.fileName, fileSize: d.fileSize }),
    ),
  }));
  return NextResponse.json({ applications });
}
