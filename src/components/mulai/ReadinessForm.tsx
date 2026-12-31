"use client";

import { useState } from "react";
import Link from "next/link";
import { COMMUNITY_URL } from "@/lib/landing-copy";
import {
  EDUCATION_OPTIONS,
  MAX_DOC_SIZE,
  normalizeWhatsapp,
  validateReadiness,
  type DocCategory,
  type ReadinessFields,
} from "@/lib/readiness";
import { INTEREST_LABEL, type Interest } from "@/lib/rework-products";

const EMPTY: ReadinessFields = {
  fullName: "",
  whatsappNumber: "",
  email: "",
  lastEducation: "",
  targetCountry: "",
  targetCampus: "",
  plannedIntake: "",
  linkedinUrl: "",
  scholarshipPlan: "",
};

const DOCS: { category: DocCategory; label: string }[] = [
  { category: "cv", label: "CV" },
  { category: "essay", label: "Essay atau motivation letter" },
  { category: "ielts", label: "Sertifikat IELTS atau TOEFL" },
];

const STEP_ONE: (keyof ReadinessFields)[] = [
  "fullName",
  "whatsappNumber",
  "email",
  "lastEducation",
  "targetCountry",
  "plannedIntake",
];

const inputClass =
  "w-full min-h-12 rounded-xl border border-border bg-white px-3.5 text-base text-foreground placeholder:text-text-muted-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

type Errors = Partial<Record<keyof ReadinessFields, string>>;

export default function ReadinessForm({ interest }: { interest?: Interest }) {
  const [step, setStep] = useState<1 | 2 | "done">(1);
  const [fields, setFields] = useState<ReadinessFields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [files, setFiles] = useState<Partial<Record<DocCategory, File>>>({});
  const [fileErrors, setFileErrors] = useState<Partial<Record<DocCategory, string>>>({});
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const [failedDocs, setFailedDocs] = useState<string[]>([]);

  const set = (key: keyof ReadinessFields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function next() {
    const all = validateReadiness(fields);
    const stepErrors: Errors = {};
    for (const key of STEP_ONE) if (all[key]) stepErrors[key] = all[key];
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0) {
      setStep(2);
      window.scrollTo({ top: 0 });
    }
  }

  function pickFile(category: DocCategory, file: File | undefined) {
    if (file && file.size > MAX_DOC_SIZE) {
      setFileErrors((e) => ({ ...e, [category]: "File terlalu besar, maksimum 4 MB." }));
      return;
    }
    setFileErrors((e) => ({ ...e, [category]: undefined }));
    setFiles((f) => ({ ...f, [category]: file }));
  }

  async function submit() {
    const all = validateReadiness(fields);
    if (Object.keys(all).length > 0) {
      setErrors(all);
      if (STEP_ONE.some((key) => all[key])) setStep(1);
      return;
    }
    if (!consent) {
      setFormError("Centang persetujuan dulu supaya dokumenmu bisa kami baca.");
      return;
    }
    setSending(true);
    setFormError("");
    try {
      const res = await fetch("/api/readiness", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, consent, website, interest }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields) setErrors(data.fields);
        setFormError(data.error || "Datamu belum terkirim. Coba lagi sebentar lagi.");
        return;
      }
      const failed: string[] = [];
      for (const doc of DOCS) {
        const file = files[doc.category];
        if (!file) continue;
        const form = new FormData();
        form.set("file", file);
        form.set("category", doc.category);
        form.set("token", data.uploadToken);
        const up = await fetch(`/api/readiness/${data.id}/documents`, {
          method: "POST",
          body: form,
        }).catch(() => null);
        if (!up || !up.ok) failed.push(doc.label);
      }
      setFailedDocs(failed);
      setStep("done");
      window.scrollTo({ top: 0 });
    } catch {
      setFormError("Koneksi terputus. Coba kirim lagi.");
    } finally {
      setSending(false);
    }
  }

  if (step === "done") {
    const wa = normalizeWhatsapp(fields.whatsappNumber) ?? "";
    const masked = `+${wa.slice(0, 4)} •••• ${wa.slice(-3)}`;
    return (
      <div className="flex flex-col gap-5">
        <h1 className="text-[26px] font-extrabold leading-tight text-foreground font-[family-name:var(--font-heading)]">
          Terima kasih, {fields.fullName.trim().split(/\s+/)[0]}.
        </h1>
        <p className="text-base leading-relaxed text-text-muted">
          Profil kamu kami baca satu per satu, jadi hasilnya tidak instan. Report card pribadi
          kamu akan kami kirim ke WhatsApp{" "}
          <span className="font-semibold text-foreground">{masked}</span> dalam beberapa hari
          kerja.
        </p>
        <ol className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 text-sm">
          <StatusRow done label="Data diterima" />
          <StatusRow done label="Sedang dibaca tim Satu Tuju" />
          <StatusRow label="Report card dikirim ke WhatsApp" />
        </ol>
        {failedDocs.length > 0 && (
          <p role="alert" className="rounded-xl bg-danger-light px-4 py-3 text-sm text-danger">
            Datamu sudah masuk, tapi file ini belum terunggah: {failedDocs.join(", ")}. Kamu
            bisa mengirimnya nanti lewat WhatsApp saat kami menghubungimu.
          </p>
        )}
        <div className="flex flex-col gap-3 pt-2">
          <p className="text-sm font-semibold text-foreground">Sambil menunggu</p>
          <a
            href={COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-sm font-bold"
          >
            Gabung komunitas Satu Tuju
          </a>
          <Link
            href="/mulai"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-white px-6 text-sm font-semibold text-primary"
          >
            Kenalan dengan para mentor
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (step === 1) next();
        else submit();
      }}
      className="flex flex-col gap-5"
    >
      <div>
        <div className="flex gap-1.5" aria-hidden="true">
          <div className="h-1.5 flex-1 rounded-full bg-primary" />
          <div className={`h-1.5 flex-1 rounded-full ${step === 2 ? "bg-primary" : "bg-border"}`} />
        </div>
        <p className="mt-2 text-xs text-text-muted-2">
          Langkah {step} dari 2{interest && ` · ${INTEREST_LABEL[interest]}`}
        </p>
      </div>

      {step === 1 ? (
        <>
          <h1 className="text-[26px] font-extrabold leading-tight text-foreground font-[family-name:var(--font-heading)]">
            Ceritain diri kamu
          </h1>
          <Field id="fullName" label="Nama lengkap" error={errors.fullName}>
            <input id="fullName" className={inputClass} autoComplete="name" value={fields.fullName} onChange={(e) => set("fullName")(e.target.value)} />
          </Field>
          <Field id="whatsappNumber" label="Nomor WhatsApp" hint="Report card kamu dikirim ke nomor ini." error={errors.whatsappNumber}>
            <input id="whatsappNumber" className={inputClass} type="tel" inputMode="tel" autoComplete="tel" placeholder="081234567890" value={fields.whatsappNumber} onChange={(e) => set("whatsappNumber")(e.target.value)} />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <input id="email" className={inputClass} type="email" inputMode="email" autoComplete="email" value={fields.email} onChange={(e) => set("email")(e.target.value)} />
          </Field>
          <Field id="lastEducation" label="Pendidikan terakhir" error={errors.lastEducation}>
            <select id="lastEducation" className={inputClass} value={fields.lastEducation} onChange={(e) => set("lastEducation")(e.target.value)}>
              <option value="">Pilih</option>
              {EDUCATION_OPTIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id="targetCountry" label="Negara tujuan" error={errors.targetCountry}>
            <input id="targetCountry" className={inputClass} placeholder="Misal: Inggris" value={fields.targetCountry} onChange={(e) => set("targetCountry")(e.target.value)} />
          </Field>
          <Field id="targetCampus" label="Kampus dan jurusan impian" hint="Boleh dikosongkan kalau belum tahu.">
            <input id="targetCampus" className={inputClass} value={fields.targetCampus} onChange={(e) => set("targetCampus")(e.target.value)} />
          </Field>
          <Field id="plannedIntake" label="Rencana berangkat" error={errors.plannedIntake}>
            <input id="plannedIntake" className={inputClass} placeholder="Misal: September 2027" value={fields.plannedIntake} onChange={(e) => set("plannedIntake")(e.target.value)} />
          </Field>
          <button type="submit" className="btn-primary min-h-13 rounded-xl px-6 py-3.5 text-base font-bold">
            Lanjut
          </button>
        </>
      ) : (
        <>
          <div>
            <h1 className="text-[26px] font-extrabold leading-tight text-foreground font-[family-name:var(--font-heading)]">
              Unggah dokumen kamu
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Belum lengkap juga ngga apa-apa, unggah yang udah ada. PDF, Word, atau foto,
              maksimum 4 MB per file.
            </p>
          </div>
          {DOCS.map((doc) => (
            <div key={doc.category}>
              <label className="flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-border-hover bg-white px-4 py-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">{doc.label}</span>
                  <span className="block truncate text-xs text-text-muted-2">
                    {files[doc.category]?.name ?? "Kalau sudah ada"}
                  </span>
                </span>
                <span className="flex-none text-sm font-bold text-primary">
                  {files[doc.category] ? "Ganti" : "Pilih file"}
                </span>
                <input
                  type="file"
                  className="sr-only"
                  accept=".pdf,.doc,.docx,image/jpeg,image/png,image/webp"
                  onChange={(e) => pickFile(doc.category, e.target.files?.[0])}
                />
              </label>
              {fileErrors[doc.category] && (
                <p role="alert" className="mt-1.5 text-sm text-danger">{fileErrors[doc.category]}</p>
              )}
            </div>
          ))}
          <Field id="linkedinUrl" label="Link LinkedIn" hint="Kalau ada." error={errors.linkedinUrl}>
            <input id="linkedinUrl" className={inputClass} type="url" inputMode="url" placeholder="https://linkedin.com/in/..." value={fields.linkedinUrl} onChange={(e) => set("linkedinUrl")(e.target.value)} />
          </Field>
          <Field id="scholarshipPlan" label="Rencana beasiswa" hint="Misal: LPDP, Chevening, atau biaya sendiri.">
            <input id="scholarshipPlan" className={inputClass} value={fields.scholarshipPlan} onChange={(e) => set("scholarshipPlan")(e.target.value)} />
          </Field>
          {/* Honeypot: hidden from people, filled by bots. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={website} onChange={(e) => setWebsite(e.target.value)} />
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-text-muted">
            <input type="checkbox" className="mt-0.5 h-5 w-5 flex-none accent-primary" checked={consent} onChange={(e) => { setConsent(e.target.checked); setFormError(""); }} />
            <span>Saya setuju data dan dokumen saya dibaca tim Satu Tuju untuk menyusun report card.</span>
          </label>
          {formError && (
            <p role="alert" className="rounded-xl bg-danger-light px-4 py-3 text-sm text-danger">{formError}</p>
          )}
          <button type="submit" disabled={sending} className="btn-primary min-h-13 rounded-xl px-6 py-3.5 text-base font-bold">
            {sending ? "Mengirim…" : "Kirim"}
          </button>
          <button type="button" disabled={sending} onClick={() => setStep(1)} className="min-h-12 text-sm font-semibold text-primary">
            Kembali ke data diri
          </button>
        </>
      )}
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-sm text-danger">{error}</p>
      ) : (
        hint && <p className="text-xs text-text-muted-2">{hint}</p>
      )}
    </div>
  );
}

function StatusRow({ label, done }: { label: string; done?: boolean }) {
  return (
    <li className={`flex items-center gap-3 ${done ? "font-semibold text-foreground" : "text-text-muted-2"}`}>
      <span
        aria-hidden="true"
        className={`h-3.5 w-3.5 flex-none rounded-full border-2 ${done ? "border-primary bg-primary" : "border-border-hover bg-white"}`}
      />
      {label}
    </li>
  );
}
