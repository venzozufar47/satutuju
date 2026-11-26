"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import { getCached, invalidate, revalidate } from "@/lib/swr-lite";
import { formatJakartaDate } from "@/lib/datetime-id";
import { MONITOR_FLAGS, REMINDER_SNOOZE_DAYS, STALE_DAYS, type MonitorHealth, type MonitorRow } from "@/lib/monitoring";

const API = "/api/admin/monitoring";
type Payload = { rows: MonitorRow[] };
type Filter = "all" | "attention" | "reminded" | "scheduled" | "ok" | "paused";
type Sort = "idle" | "mentor" | "mentee";

const FILTERS: Array<[Filter, string]> = [
  ["all", "Semua"],
  ["attention", "Perlu dicek"],
  ["reminded", "Sudah diingatkan"],
  ["scheduled", "Terjadwal"],
  ["ok", "Aman"],
  ["paused", "Ditunda"],
];

const HEALTH: Record<MonitorHealth, { label: string; variant: "danger" | "warning" | "success" | "info" | "neutral" }> = {
  critical: { label: "Lama vakum", variant: "danger" },
  stale: { label: "Perlu dicek", variant: "warning" },
  scheduled: { label: "Terjadwal", variant: "info" },
  ok: { label: "Aman", variant: "success" },
  paused: { label: "Ditunda", variant: "neutral" },
  reminded: { label: "Sudah diingatkan", variant: "info" },
};

const inGroup = (r: MonitorRow, f: Filter) =>
  f === "all" || (f === "attention" ? r.health === "critical" || r.health === "stale" : r.health === f);

const flagLabel = (flag: NonNullable<MonitorRow["flag"]>) =>
  flag.flag === "custom"
    ? flag.note || "Lainnya"
    : MONITOR_FLAGS.find((f) => f.value === flag.flag)?.label ?? flag.flag;

const field = "rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground";

export default function MonitoringBoard() {
  const [data, setData] = useState<Payload | null>(() => getCached<Payload>(API) ?? null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("idle");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const next = await revalidate<Payload | null>(API);
    if (next) setData(next);
    setFailed(!next);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => void load());
    return () => cancelAnimationFrame(raf);
  }, [load]);

  const reload = useCallback(async () => {
    invalidate(API);
    await load();
  }, [load]);

  if (!data) {
    return failed ? (
      <div className="card text-sm text-text-muted">
        Data monitoring gagal dimuat.{" "}
        <button className="text-primary font-medium underline" onClick={() => void reload()}>Coba lagi</button>
      </div>
    ) : (
      <div className="skeleton h-64 w-full rounded-xl" />
    );
  }

  const q = query.trim().toLowerCase();
  const rows = data.rows
    .filter((r) => inGroup(r, filter))
    .filter((r) => !q || `${r.mentee.name} ${r.mentor.name}`.toLowerCase().includes(q))
    .sort((a, b) =>
      sort === "idle" ? b.idleDays - a.idleDays : a[sort].name.localeCompare(b[sort].name),
    );

  return (
    <div className="space-y-3">
      {failed && (
        <p role="alert" className="rounded-lg border border-surface-amber-border bg-surface-amber px-4 py-2 text-sm">
          Gagal memperbarui. Data di bawah mungkin sudah lama.{" "}
          <button className="cursor-pointer font-medium underline" onClick={() => void reload()}>Coba lagi</button>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition ${
              filter === key ? "border-primary bg-brand-blue-soft text-primary font-medium" : "border-border text-text-muted hover:text-foreground"
            }`}
          >
            {label} <span className="tabular-nums">{data.rows.filter((r) => inGroup(r, key)).length}</span>
          </button>
        ))}
        <div className="flex w-full gap-2 sm:ml-auto sm:w-auto">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama…"
            aria-label="Cari mentee atau mentor"
            className={`${field} min-w-0 flex-1 sm:w-44`}
          />
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Urutkan" className={field}>
            <option value="idle">Terlama vakum</option>
            <option value="mentor">Per mentor</option>
            <option value="mentee">Per mentee</option>
          </select>
        </div>
      </div>

      <ul className="card !p-0 overflow-hidden divide-y divide-border">
        {rows.length === 0 && <li className="px-4 py-8 text-center text-sm text-text-muted">Tidak ada pairing di filter ini.</li>}
        {rows.map((r) => {
          const open = openId === r.pairingId;
          const last = r.reminders[0];
          return (
            <li key={r.pairingId}>
              <button
                onClick={() => setOpenId(open ? null : r.pairingId)}
                aria-expanded={open}
                className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-4 py-3 text-left transition hover:bg-surface-elevated/50 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.6fr)_auto]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Avatar name={r.mentee.name} size="sm" src={r.mentee.avatar || undefined} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{r.mentee.name}</span>
                    <span className="block truncate text-xs text-text-muted">mentor {r.mentor.name}</span>
                  </span>
                </span>
                <span className="col-start-1 text-sm tabular-nums sm:col-start-auto">
                  <span className="block">
                    {!r.lastSessionAt ? `Belum pernah (${r.idleDays} hari)` : r.idleDays === 0 ? "Hari ini" : `${r.idleDays} hari lalu`}
                  </span>
                  <span className="block text-xs text-text-muted">{r.done}/{r.total} sesi</span>
                </span>
                <span className="col-start-1 flex min-w-0 flex-wrap items-center gap-1.5 sm:col-start-auto">
                  <Badge variant={HEALTH[r.health].variant}>{HEALTH[r.health].label}</Badge>
                  {r.flag && <span className="text-xs text-text-muted">{flagLabel(r.flag)}</span>}
                  {r.reviewDue && <Badge variant="warning">Cek ulang flag</Badge>}
                  {r.remindAgainAt && last && (
                    <span className="text-xs text-text-muted">
                      ke {last.target}, ingatkan lagi {formatJakartaDate(r.remindAgainAt)}
                    </span>
                  )}
                </span>
                <Icon
                  name="chevron-down"
                  size={16}
                  className={`col-start-2 row-start-1 text-text-muted-2 transition-transform sm:col-start-auto sm:row-start-auto ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && <Detail row={r} onSaved={reload} />}
            </li>
          );
        })}
      </ul>
      <p className="text-xs text-text-muted-2">
        Hanya pairing aktif. &quot;Perlu dicek&quot;: lebih dari {STALE_DAYS} hari tanpa sesi selesai dan tanpa jadwal. Reminder menunda status ini {REMINDER_SNOOZE_DAYS} hari.
      </p>
    </div>
  );
}

function Detail({ row, onSaved }: { row: MonitorRow; onSaved: () => Promise<void> }) {
  const [flag, setFlag] = useState(row.flag?.flag ?? "");
  const [note, setNote] = useState(row.flag?.note ?? "");
  const [reviewAt, setReviewAt] = useState(row.flag?.reviewAt ?? "");
  const [reminderNote, setReminderNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(method: "PUT" | "POST" | "DELETE", body?: object, query = "") {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(API + query, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify({ pairingId: row.pairingId, ...body }) : undefined,
      });
      if (!res.ok) throw new Error((await res.json()).error);
      if (method === "POST") setReminderNote("");
      await onSaved();
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Gagal menyimpan");
    }
    setBusy(false);
  }

  const facts: Array<[string, string]> = [
    ["Sesi terakhir", row.lastSessionAt ? `Sesi ${row.lastSessionNum}, ${formatJakartaDate(row.lastSessionAt)}` : "Belum ada"],
    ["Jadwal berikutnya", row.nextBooking ? `${row.nextBooking} WIB` : "Belum ada"],
    ["Booking menunggu mentor", String(row.pendingBookings)],
    ["Laporan mentor terakhir", formatJakartaDate(row.lastReportAt)],
    ["Dibaca mentee", formatJakartaDate(row.lastReportViewedAt)],
  ];

  return (
    <div className="grid gap-6 border-t border-border bg-surface-elevated/40 px-4 py-4 lg:grid-cols-3">
      <div>
        <dl className="space-y-1.5 text-sm">
          {facts.map(([term, value]) => (
            <div key={term} className="flex justify-between gap-3">
              <dt className="text-text-muted">{term}</dt>
              <dd className="text-right tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href={`/dashboard/pairings/${row.pairingId}`} className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
          Buka detail pairing
        </Link>
      </div>

      <form
        className="space-y-2"
        onSubmit={(e) => {
          e.preventDefault();
          void send("PUT", { flag, note, reviewAt });
        }}
      >
        <label className="block text-sm font-medium">
          Kondisi
          <select value={flag} onChange={(e) => setFlag(e.target.value)} className={`${field} mt-1 w-full font-normal`}>
            <option value="">Tanpa flag</option>
            {MONITOR_FLAGS.map((f) => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
        </label>
        {flag && (
          <>
            <label className="block text-xs text-text-muted">
              {flag === "custom" ? "Keterangan (wajib)" : "Catatan (opsional)"}
              <input value={note} onChange={(e) => setNote(e.target.value)} required={flag === "custom"} className={`${field} mt-1 w-full`} />
            </label>
            <label className="block text-xs text-text-muted">
              Cek lagi tanggal (opsional)
              <input type="date" value={reviewAt} onChange={(e) => setReviewAt(e.target.value)} className={`${field} mt-1 w-full`} />
            </label>
          </>
        )}
        <button type="submit" disabled={busy} className="btn-primary text-sm disabled:opacity-50">
          Simpan kondisi
        </button>
      </form>

      <div className="space-y-2">
        <label className="block text-sm font-medium">
          Reminder
          <input
            value={reminderNote}
            onChange={(e) => setReminderNote(e.target.value)}
            placeholder="Catatan (opsional)"
            className={`${field} mt-1 w-full font-normal`}
          />
        </label>
        {(["mentor", "mentee"] as const).map((target) => {
          const wa = row[target].wa;
          return (
            <div key={target} className="flex flex-wrap items-center gap-2">
              {wa ? (
                <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                  WA {target}
                </a>
              ) : (
                <span className="text-xs text-text-muted-2">Nomor {target} kosong</span>
              )}
              <button
                onClick={() => void send("POST", { target, note: reminderNote })}
                disabled={busy}
                className="btn-ghost text-sm disabled:opacity-50"
              >
                Tandai sudah diingatkan
              </button>
            </div>
          );
        })}
        {row.reminders.length > 0 && (
          <ul className="space-y-1 pt-1 text-xs text-text-muted">
            {row.reminders.map((m) => (
              <li key={m.id} className="flex items-start justify-between gap-2">
                <span>
                  {formatJakartaDate(m.createdAt)}, {m.target}
                  {m.note && `: ${m.note}`}
                </span>
                <button
                  onClick={() => void send("DELETE", undefined, `?id=${m.id}`)}
                  disabled={busy}
                  aria-label={`Hapus reminder ${m.target} ${formatJakartaDate(m.createdAt)}`}
                  className="cursor-pointer p-1 hover:text-danger"
                >
                  <Icon name="x" size={12} />
                </button>
              </li>
            ))}
          </ul>
        )}
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      </div>
    </div>
  );
}
