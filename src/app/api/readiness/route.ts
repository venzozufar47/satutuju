import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import {
  normalizeWhatsapp,
  validateReadiness,
  type ReadinessFields,
} from "@/lib/readiness";
import { INTERESTS } from "@/lib/rework-products";

const FIELD_KEYS: (keyof ReadinessFields)[] = [
  "fullName",
  "whatsappNumber",
  "email",
  "lastEducation",
  "targetCountry",
  "targetCampus",
  "plannedIntake",
  "linkedinUrl",
  "scholarshipPlan",
];

/** Public: create a readiness application. Documents are uploaded afterwards,
 *  one request per file, with the returned token. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  }
  // Honeypot: real visitors never fill this hidden field.
  if (body.website) return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });

  const fields = {} as ReadinessFields;
  for (const key of FIELD_KEYS) {
    const value = body[key];
    fields[key] = typeof value === "string" ? value.trim().slice(0, 300) : "";
  }
  const errors = validateReadiness(fields);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Periksa lagi isianmu.", fields: errors }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Persetujuan wajib dicentang." }, { status: 400 });
  }

  const id = crypto.randomUUID();
  const uploadToken = crypto.randomUUID();
  const { error } = await supabase.from("ReadinessApplication").insert({
    id,
    fullName: fields.fullName,
    whatsappNumber: normalizeWhatsapp(fields.whatsappNumber),
    email: fields.email.toLowerCase(),
    lastEducation: fields.lastEducation,
    targetCountry: fields.targetCountry,
    targetCampus: fields.targetCampus || null,
    plannedIntake: fields.plannedIntake,
    linkedinUrl: fields.linkedinUrl || null,
    scholarshipPlan: fields.scholarshipPlan || null,
    interest: INTERESTS.find((i) => i === body.interest) ?? null,
    consentAt: new Date().toISOString(),
    uploadToken,
  });
  if (error) {
    console.error("Readiness application insert error:", error);
    return NextResponse.json(
      { error: "Datamu belum tersimpan. Coba lagi sebentar lagi." },
      { status: 500 },
    );
  }
  return NextResponse.json({ id, uploadToken });
}
