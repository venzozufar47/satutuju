"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/lib/hooks";
import Badge from "@/components/ui/Badge";
import { formatJakartaDateTime } from "@/lib/datetime-id";
import {
  READINESS_STATUSES,
  READINESS_STATUS_LABEL,
  type ReadinessStatus,
} from "@/lib/readiness";
import { INTERESTS, INTEREST_LABEL, type Interest } from "@/lib/rework-products";

/**
 * 2027 rework: admin list of readiness applications sent from /mulai/daftar.
 * The admin reads each applicant's data and documents, then marks the
 * application as reviewed and, later, as report sent.
 */

type Application = {
  id: string;
  fullName: string;
  whatsappNumber: string;
  email: string;
  lastEducation: string;
  targetCountry: string;
  targetCampus: string | null;
  plannedIntake: string;
  linkedinUrl: string | null;
  scholarshipPlan: string | null;
  interest: Interest | null;
  documents: { category: string; fileName: string; fileSize: number }[];
  status: ReadinessStatus;
  createdAt: string;
};

const STATUS_VARIANT: Record<ReadinessStatus, "warning" | "info" | "success"> = {
  received: "warning",
  in_review: "info",
  sent: "success",
};

const DOC_LABEL: Record<string, string> = { cv: "CV", essay: "Essay", ielts: "IELTS/TOEFL" };

type Filter = "all" | Interest | "none";

export default function AdminReadinessPage() {
  const { user, loading: authLoading } = useUser();
  const router = useRouter();
  const [rows, setRows] = useState<Application[] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && user && user.role !== "admin") router.push("/dashboard");
  }, [user, authLoading, router]);

  useEffect(() => {
    fetch("/api/admin/readiness", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : { applications: [] }))
      .then((d: { applications: Application[] }) => setRows(d.applications ?? []))
      .catch(() => setRows([]));
  }, []);

  const filtered = useMemo(() => {
    if (!rows) return [];
    if (filter === "all") return rows;
    if (filter === "none") return rows.filter((r) => !r.interest);
    return rows.filter((r) => r.interest === filter);
  }, [rows, filter]);

  async function setStatus(id: string, status: ReadinessStatus) {
    const previous = rows;
    setError("");
    setRows((list) => list?.map((r) => (r.id === id ? { ...r, status } : r)) ?? null);
    const res = await fetch(`/api/admin/readiness/${id}`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => null);
    if (!res || !res.ok) {
      setRows(previous);
      setError("Status belum tersimpan. Coba lagi.");
    }
  }

  if (authLoading || rows === null) {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="skeleton h-10 w-64" />
        <div className="skeleton h-72 w-full rounded-2xl" />
      </div>
    );
  }
  if (user && user.role !== "admin") return null;

  const count = (f: Filter) =>
    f === "all"
      ? rows.length
      : f === "none"
        ? rows.filter((r) => !r.interest).length
        : rows.filter((r) => r.interest === f).length;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-extrabold text-foreground">
          Pendaftar Readiness
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Data dan dokumen yang dikirim lewat formulir /mulai/daftar. Telaah tiap pendaftar,
          lalu tandai statusnya. Report card dikirim manual lewat WhatsApp.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 text-sm">
        {(["all", ...INTERESTS, "none"] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`min-h-10 rounded-full border px-4 font-medium transition ${
              filter === f
                ? "border-primary bg-primary text-white"
                : "border-border bg-surface-elevated text-foreground hover:border-primary"
            }`}
          >
            {f === "all" ? "Semua" : f === "none" ? "Tanpa minat" : INTEREST_LABEL[f]} ({count(f)})
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-danger-light px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface-elevated px-4 py-12 text-center text-sm text-text-muted-2">
          Belum ada pendaftar pada filter ini.
        </p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((r) => (
            <li key={r.id} className="rounded-2xl border border-border bg-surface-elevated">
              <details className="group">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-2 px-4 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-foreground">{r.fullName}</span>
                    <span className="block text-xs text-text-muted-2">
                      {r.targetCountry} · {r.plannedIntake} · {formatJakartaDateTime(r.createdAt)}
                    </span>
                  </span>
                  {r.interest && <Badge variant="primary">{INTEREST_LABEL[r.interest]}</Badge>}
                  <Badge variant="neutral">{r.documents.length} dokumen</Badge>
                  <Badge variant={STATUS_VARIANT[r.status]}>{READINESS_STATUS_LABEL[r.status]}</Badge>
                </summary>

                <div className="space-y-4 border-t border-border px-4 py-4 text-sm">
                  <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    <Item label="WhatsApp">
                      <a
                        className="text-primary underline"
                        href={`https://wa.me/${r.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        +{r.whatsappNumber}
                      </a>
                    </Item>
                    <Item label="Email">{r.email}</Item>
                    <Item label="Pendidikan terakhir">{r.lastEducation}</Item>
                    <Item label="Kampus dan jurusan impian">{r.targetCampus || "Belum diisi"}</Item>
                    <Item label="Rencana beasiswa">{r.scholarshipPlan || "Belum diisi"}</Item>
                    <Item label="LinkedIn">
                      {r.linkedinUrl ? (
                        <a
                          className="break-all text-primary underline"
                          href={r.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {r.linkedinUrl}
                        </a>
                      ) : (
                        "Belum diisi"
                      )}
                    </Item>
                  </dl>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-text-muted-2">Dokumen</p>
                    {r.documents.length === 0 ? (
                      <p className="mt-1 text-text-muted">Tidak ada dokumen yang diunggah.</p>
                    ) : (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {r.documents.map((d) => (
                          <a
                            key={d.category}
                            href={`/api/admin/readiness/${r.id}/document?category=${d.category}`}
                            className="inline-flex min-h-10 items-center rounded-xl border border-border px-3 font-medium text-primary hover:border-primary"
                          >
                            Unduh {DOC_LABEL[d.category] ?? d.category} ({Math.max(1, Math.round(d.fileSize / 1024))} KB)
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <label className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wide text-text-muted-2">Status</span>
                    <select
                      value={r.status}
                      onChange={(e) => setStatus(r.id, e.target.value as ReadinessStatus)}
                      className="min-h-10 rounded-xl border border-border bg-surface-elevated px-3 text-foreground"
                    >
                      {READINESS_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {READINESS_STATUS_LABEL[s]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-text-muted-2">{label}</dt>
      <dd className="mt-0.5 text-foreground">{children}</dd>
    </div>
  );
}
