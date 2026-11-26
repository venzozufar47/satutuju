import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { requireAdmin } from "@/lib/leads/auth-guards";
import { normalizeWhatsappNumber } from "@/lib/integrations/fonnte";
import {
  MONITOR_FLAGS,
  REMINDER_SNOOZE_DAYS,
  monitorHealth,
  type MonitorReminder,
  type MonitorRow,
} from "@/lib/monitoring";

/** DB timestamps are timezone-naive UTC; mark them so they parse as UTC. */
const utc = (v: string | null | undefined) =>
  v ? (/[zZ]|[+-]\d{2}:?\d{2}$/.test(v) ? v : `${v}Z`) : null;

const latest = (values: Array<string | null>) =>
  values.map(utc).filter(Boolean).sort().pop() ?? null;

interface PairingQueryRow {
  id: string;
  mentorId: string;
  menteeId: string;
  startDate: string;
  mentor: { name: string; avatar: string | null };
  mentee: { name: string; avatar: string | null };
  sessions: Array<{
    sessionNum: number;
    status: string;
    completedAt: string | null;
    mentorSubmittedAt: string | null;
    menteeViewedAt: string | null;
  }>;
}

export async function GET() {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { data, error } = await supabase
    .from("Pairing")
    .select(
      "id, mentorId, menteeId, startDate, mentor:User!mentorId(name, avatar), mentee:User!menteeId(name, avatar), sessions:Session(sessionNum, status, completedAt, mentorSubmittedAt, menteeViewedAt)",
    )
    .eq("status", "active");
  if (error) {
    console.error("[monitoring] pairing query", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
  const pairings = (data ?? []) as unknown as PairingQueryRow[];
  const pairingIds = pairings.map((p) => p.id);
  const menteeIds = pairings.map((p) => p.menteeId);
  const mentorIds = pairings.map((p) => p.mentorId);

  // ScheduleSlot date/time are Jakarta wall-clock strings. "sv-SE" formats as
  // "YYYY-MM-DD HH:MM", so plain string comparison works.
  const now = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Jakarta" }).slice(0, 16);
  const today = now.slice(0, 10);

  const [flags, reminders, bookings, menteeProfiles, mentorProfiles] = await Promise.all([
    supabase.from("PairingFlag").select("pairingId, flag, note, reviewAt").in("pairingId", pairingIds),
    supabase
      .from("PairingReminder")
      .select("id, pairingId, target, note, createdAt")
      .in("pairingId", pairingIds)
      .order("createdAt", { ascending: false }),
    supabase
      .from("ScheduleBooking")
      .select("menteeId, status, requestedStart, requestedEnd, slot:ScheduleSlot!inner(mentorId, date, startTime, endTime)")
      .in("menteeId", menteeIds)
      .in("status", ["accepted", "pending"])
      .gte("slot.date", today),
    supabase.from("MenteeProfile").select("userId, phoneNumber").in("userId", menteeIds),
    supabase.from("MentorProfile").select("userId, phoneNumber").in("userId", mentorIds),
  ]);
  // A partial answer would show wrong statuses (e.g. a booked pairing as
  // overdue), so any failed query fails the request.
  const failed = [flags, reminders, bookings, menteeProfiles, mentorProfiles].find((r) => r.error);
  if (failed) {
    console.error("[monitoring] query", failed.error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }

  const phones = new Map<string, string | null>();
  for (const p of [...(menteeProfiles.data ?? []), ...(mentorProfiles.data ?? [])]) {
    phones.set(p.userId, p.phoneNumber ? normalizeWhatsappNumber(p.phoneNumber) : null);
  }
  const upcoming = (bookings.data ?? []) as unknown as Array<{
    menteeId: string;
    status: string;
    requestedStart: string | null;
    requestedEnd: string | null;
    slot: { mentorId: string; date: string; startTime: string; endTime: string };
  }>;

  const rows: MonitorRow[] = pairings.map((p) => {
    const completed = p.sessions.filter((s) => s.status === "completed");
    const lastSessionAt = latest(completed.map((s) => s.completedAt));
    const idleSince = lastSessionAt ?? utc(p.startDate)!;
    const idleDays = Math.max(0, Math.floor((Date.now() - Date.parse(idleSince)) / 86_400_000));
    // Drop today's bookings that have already ended.
    const mine = upcoming.filter(
      (b) =>
        b.menteeId === p.menteeId &&
        b.slot.mentorId === p.mentorId &&
        `${b.slot.date} ${b.requestedEnd ?? b.slot.endTime}` > now,
    );
    const nextBooking =
      mine
        .filter((b) => b.status === "accepted")
        .map((b) => `${b.slot.date} ${b.requestedStart ?? b.slot.startTime}`)
        .sort()[0] ?? null;

    const flag = flags.data?.find((f) => f.pairingId === p.id) ?? null;
    const reviewDue = !!flag?.reviewAt && flag.reviewAt <= today;
    const pauses = MONITOR_FLAGS.find((f) => f.value === flag?.flag)?.pauses ?? false;
    // Newest first (query order). A reminder to either side counts.
    const mineReminders = (reminders.data ?? []).filter((r) => r.pairingId === p.id);
    const snoozeEnd = mineReminders[0]
      ? Date.parse(utc(mineReminders[0].createdAt)!) + REMINDER_SNOOZE_DAYS * 86_400_000
      : 0;
    const health = monitorHealth({
      hasUpcoming: !!nextBooking,
      paused: pauses && !reviewDue,
      idleDays,
      snoozed: snoozeEnd > Date.now(),
    });

    return {
      pairingId: p.id,
      mentor: { ...p.mentor, wa: phones.get(p.mentorId) ?? null },
      mentee: { ...p.mentee, wa: phones.get(p.menteeId) ?? null },
      done: completed.length,
      total: p.sessions.length,
      lastSessionAt,
      lastSessionNum: completed.length ? Math.max(...completed.map((s) => s.sessionNum)) : null,
      idleDays,
      nextBooking,
      pendingBookings: mine.filter((b) => b.status === "pending").length,
      lastReportAt: latest(p.sessions.map((s) => s.mentorSubmittedAt)),
      lastReportViewedAt: latest(p.sessions.map((s) => s.menteeViewedAt)),
      health,
      reviewDue,
      remindAgainAt: health === "reminded" ? new Date(snoozeEnd).toISOString() : null,
      flag: flag ? { flag: flag.flag, note: flag.note, reviewAt: flag.reviewAt } : null,
      reminders: mineReminders.map((r): MonitorReminder => ({
          id: r.id,
          target: r.target,
          note: r.note,
          createdAt: utc(r.createdAt)!,
        })),
    };
  });

  return NextResponse.json({ rows });
}

const clean = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 500) : null);

function fail(error: unknown) {
  console.error("[monitoring] write", error);
  return NextResponse.json({ error: "Gagal menyimpan" }, { status: 500 });
}

/** Set or clear (flag: "") the pairing's condition. */
export async function PUT(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;
  const body = await req.json();
  const pairingId = clean(body.pairingId);
  if (!pairingId) return NextResponse.json({ error: "pairingId wajib" }, { status: 400 });

  // Clearing must be explicit; a missing field is a bad request, not a delete.
  if (body.flag === "") {
    const { error } = await supabase.from("PairingFlag").delete().eq("pairingId", pairingId);
    return error ? fail(error) : NextResponse.json({ ok: true });
  }
  if (!MONITOR_FLAGS.some((f) => f.value === body.flag)) {
    return NextResponse.json({ error: "Flag tidak dikenal" }, { status: 400 });
  }
  const note = clean(body.note);
  if (body.flag === "custom" && !note) {
    return NextResponse.json({ error: "Isi keterangan untuk flag lainnya" }, { status: 400 });
  }
  const { error } = await supabase.from("PairingFlag").upsert({
    pairingId,
    flag: body.flag,
    note,
    reviewAt: /^\d{4}-\d{2}-\d{2}$/.test(body.reviewAt) ? body.reviewAt : null,
    updatedAt: new Date().toISOString(),
  });
  return error ? fail(error) : NextResponse.json({ ok: true });
}

/** Log a reminder the admin sent by hand. */
export async function POST(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;
  const body = await req.json();
  const pairingId = clean(body.pairingId);
  if (!pairingId || (body.target !== "mentor" && body.target !== "mentee")) {
    return NextResponse.json({ error: "Data tidak lengkap" }, { status: 400 });
  }
  const { error } = await supabase.from("PairingReminder").insert({
    id: crypto.randomUUID(),
    pairingId,
    target: body.target,
    note: clean(body.note),
    createdAt: new Date().toISOString(),
  });
  return error ? fail(error) : NextResponse.json({ ok: true }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id wajib" }, { status: 400 });
  const { error } = await supabase.from("PairingReminder").delete().eq("id", id);
  return error ? fail(error) : NextResponse.json({ ok: true });
}
