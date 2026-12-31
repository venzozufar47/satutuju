/** Shared rules for the readiness application form (/mulai/daftar). */

export const EDUCATION_OPTIONS = ["SMA/SMK", "D3", "S1/D4", "S2"] as const;

export const DOC_CATEGORIES = ["cv", "essay", "ielts"] as const;
export type DocCategory = (typeof DOC_CATEGORIES)[number];

/** Kept under the hosting platform's request size limit. */
export const MAX_DOC_SIZE = 4 * 1024 * 1024;

export interface ReadinessFields {
  fullName: string;
  whatsappNumber: string;
  email: string;
  lastEducation: string;
  targetCountry: string;
  targetCampus: string;
  plannedIntake: string;
  linkedinUrl: string;
  scholarshipPlan: string;
}

/** "0812-3456 789" / "+62 812…" → "628123456789"; null when not a phone number. */
export function normalizeWhatsapp(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  else if (digits.startsWith("8")) digits = "62" + digits;
  return /^\d{10,15}$/.test(digits) ? digits : null;
}

/** Returns a message per invalid field; empty object when all are valid. */
export function validateReadiness(
  f: ReadinessFields,
): Partial<Record<keyof ReadinessFields, string>> {
  const errors: Partial<Record<keyof ReadinessFields, string>> = {};
  if (f.fullName.trim().length < 2) errors.fullName = "Isi nama lengkapmu.";
  if (!normalizeWhatsapp(f.whatsappNumber))
    errors.whatsappNumber = "Isi nomor WhatsApp yang aktif, misal 081234567890.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    errors.email = "Isi alamat email yang benar.";
  if (!(EDUCATION_OPTIONS as readonly string[]).includes(f.lastEducation))
    errors.lastEducation = "Pilih pendidikan terakhirmu.";
  if (f.targetCountry.trim().length < 2) errors.targetCountry = "Isi negara tujuanmu.";
  if (f.plannedIntake.trim().length < 2)
    errors.plannedIntake = "Isi rencana berangkatmu, misal September 2027.";
  if (f.linkedinUrl.trim() && !/^https?:\/\/\S+$/i.test(f.linkedinUrl.trim()))
    errors.linkedinUrl = "Tautan harus diawali https://";
  return errors;
}

export const READINESS_STATUSES = ["received", "in_review", "sent"] as const;
export type ReadinessStatus = (typeof READINESS_STATUSES)[number];

export const READINESS_STATUS_LABEL: Record<ReadinessStatus, string> = {
  received: "Baru masuk",
  in_review: "Sedang ditelaah",
  sent: "Report terkirim",
};
