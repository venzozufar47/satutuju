/** Shared between the admin monitoring API and its UI. */

/** Days without a completed session before a pairing needs a look. */
export const STALE_DAYS = 14;
export const CRITICAL_DAYS = 28;
/** After a reminder, the pairing needs no new one for this many days. */
export const REMINDER_SNOOZE_DAYS = 14;

/** `pauses: true` = the silence is expected, so the pairing leaves the
 *  attention list until its review date. */
export const MONITOR_FLAGS = [
  { value: "ielts", label: "Vakum: persiapan IELTS/tes bahasa", pauses: true },
  { value: "busy", label: "Vakum: sibuk kuliah/kerja/pribadi", pauses: true },
  { value: "waiting_schedule", label: "Menunggu jadwal", pauses: true },
  { value: "waiting_admin", label: "Menunggu deposit/kontrak", pauses: true },
  { value: "waiting_result", label: "Menunggu pengumuman kampus/beasiswa", pauses: true },
  { value: "mentee_unresponsive", label: "Mentee slow response", pauses: false },
  { value: "mentor_unresponsive", label: "Mentor slow response", pauses: false },
  { value: "custom", label: "Lainnya (tulis sendiri)", pauses: true },
] as const;

export type MonitorHealth = "critical" | "stale" | "scheduled" | "ok" | "paused" | "reminded";

/** Order matters: a booked session beats any flag, a pausing flag beats
 *  idleness, and a reminder only matters once the pairing is overdue. */
export function monitorHealth(p: {
  hasUpcoming: boolean;
  paused: boolean;
  idleDays: number;
  snoozed: boolean;
}): MonitorHealth {
  if (p.hasUpcoming) return "scheduled";
  if (p.paused) return "paused";
  if (p.idleDays <= STALE_DAYS) return "ok";
  if (p.snoozed) return "reminded";
  return p.idleDays > CRITICAL_DAYS ? "critical" : "stale";
}

export interface MonitorPerson {
  name: string;
  avatar: string | null;
  /** Normalized for wa.me; null when the profile has no usable number. */
  wa: string | null;
}

export interface MonitorReminder {
  id: string;
  target: "mentor" | "mentee";
  note: string | null;
  createdAt: string;
}

export interface MonitorRow {
  pairingId: string;
  mentor: MonitorPerson;
  mentee: MonitorPerson;
  done: number;
  total: number;
  lastSessionAt: string | null;
  lastSessionNum: number | null;
  /** Days since the last completed session, or since pairing if there is none. */
  idleDays: number;
  /** "YYYY-MM-DD HH:MM" of the next accepted booking. */
  nextBooking: string | null;
  pendingBookings: number;
  lastReportAt: string | null;
  lastReportViewedAt: string | null;
  health: MonitorHealth;
  reviewDue: boolean;
  /** Set while health is "reminded": when the pairing returns to the attention list. */
  remindAgainAt: string | null;
  flag: { flag: string; note: string | null; reviewAt: string | null } | null;
  /** Newest first. */
  reminders: MonitorReminder[];
}
