import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { COMMUNITY_URL } from "@/lib/landing-copy";

/**
 * Landing page for the 2027 Global Readiness Program (/readiness).
 * Separate from the live landing page at "/", which must stay untouched.
 * Mobile first: most leads arrive from Instagram on a phone.
 */

// Until open signup exists, every CTA scrolls to the closing section.
const REGISTER_HREF = "#daftar";

const HEADING = "font-[family-name:var(--font-heading)]";

// Path colours follow the SatuTuju logo palette: blue, soft blue, lavender, cream.
const PATHS = [
  {
    code: "A",
    time: "Siap sekarang",
    title: "Langsung dipasangkan dengan mentor",
    body: "IELTS, esai, dan CV kamu sudah kuat. Kamu dapat mentor 1-on-1 untuk strategi pendaftaran sampai latihan wawancara.",
    bg: "#3958b3",
    fg: "#ffffff",
  },
  {
    code: "B",
    time: "3–6 bulan lagi",
    title: "Tinggal menutup beberapa celah",
    body: "Kamu dapat report card dan langkah yang jelas. Kalau ada mentor yang bersedia, kamu ikut dipasangkan.",
    bg: "#c6ddef",
    fg: "#111d42",
  },
  {
    code: "C",
    time: "6 bulan lebih",
    title: "Bangun fondasinya dulu",
    body: "Fokus ke bahasa Inggris, pengalaman, dan arah studi. Kamu bergerak bareng komunitas dan dicek berkala.",
    bg: "#d5c6ef",
    fg: "#111d42",
  },
  {
    code: "D",
    time: "12 bulan lebih",
    title: "Rencana setahun yang realistis",
    body: "Report card kamu berisi peta langkah per kuartal, supaya jalannya terasa nyata dan bisa dimulai hari ini.",
    bg: "#fef3d0",
    fg: "#111d42",
  },
];

const STEPS = [
  {
    icon: "user",
    title: "Daftar dan isi profilmu",
    body: "Unggah CV, esai, dan skor IELTS kalau sudah ada. Ceritakan kampus dan beasiswa yang kamu incar.",
  },
  {
    icon: "clipboard-check",
    title: "Terima report card pribadi",
    body: "Kamu langsung tahu posisimu sekarang, apa saja yang masih kurang, dan langkah berikutnya.",
  },
  {
    icon: "chart",
    title: "Kerjakan langkahnya",
    body: "Pakai alat gratis di platform, ikut checkpoint komunitas, dan perbarui profilmu setiap ada kemajuan.",
  },
  {
    icon: "users",
    title: "Naik jalur, dapat mentor",
    body: "Setiap profilmu membaik, kesiapanmu dinilai ulang. Begitu masuk Jalur A, kamu dipasangkan dengan mentor.",
  },
];

const FREE = [
  { icon: "document", title: "CV", body: "Struktur CV akademik yang dipakai pendaftar beasiswa." },
  { icon: "edit", title: "Esai", body: "Template, format, dan contoh esai dari sumber resmi." },
  { icon: "book", title: "IELTS", body: "Bank soal dan latihan untuk mengukur kemampuanmu." },
  { icon: "star", title: "Beasiswa", body: "Bank data beasiswa, checklist, dan pelacak pendaftaran." },
  { icon: "school", title: "Program & kampus", body: "Direktori kampus dan checklist syarat tiap program." },
  { icon: "chat", title: "Komunitas", body: "Grup WhatsApp dan checkpoint rutin bareng pejuang lain." },
];

const PRODUCTS = [
  {
    name: "Review CV",
    price: "Rp199 rb",
    unit: "sekali review",
    points: ["Dikerjakan mentor pilihanmu", "Catatan perbaikan per bagian"],
  },
  {
    name: "Review esai",
    price: "Rp499 rb",
    unit: "dua kali review",
    points: ["Dikerjakan mentor pilihanmu", "Review kedua setelah kamu revisi"],
  },
  {
    name: "Kelas IELTS grup",
    price: "Rp499 rb",
    unit: "per orang",
    points: ["3–7 orang, 1 mentor", "6 sesi, masing-masing 90 menit", "Pre-test, 4 materi, post-test"],
  },
];

const FAQS = [
  {
    q: "Apakah benar-benar gratis?",
    a: "Ya. Daftar, report card, komunitas, alat persiapan, dan mentorship dasar semuanya gratis. Kamu tidak perlu membeli apa pun untuk mendapatkan mentor.",
  },
  {
    q: "Lalu deposit komitmen itu apa?",
    a: "Deposit Rp1 juta hanya diminta saat kamu dipasangkan dengan mentor di Jalur A, sebagai tanda keseriusan. Uangnya kembali 100% setelah mentorship selesai.",
  },
  {
    q: "Kalau aku belum siap, apa aku ditolak?",
    a: "Tidak. Semua pendaftar mendapat report card dan jalurnya masing-masing. Kamu tetap di dalam komunitas dan bisa naik jalur kapan saja saat profilmu membaik.",
  },
  {
    q: "Apakah harus beli produk supaya bisa naik jalur?",
    a: "Tidak. Penilaian ulang terjadi setiap kamu memperbarui profil, misalnya mengunggah skor IELTS baru atau CV yang sudah diperbaiki. Produk berbayar hanya pilihan untuk yang ingin dibantu lebih dalam.",
  },
  {
    q: "Bisa ngobrol dengan mentor walau belum Jalur A?",
    a: "Bisa. Kamu boleh mengajukan konsultasi gratis 30 menit sesuai jadwal yang dibuka mentor, satu kali setiap tiga bulan.",
  },
  {
    q: "Apakah Satu Tuju menjamin aku dapat beasiswa?",
    a: "Tidak ada yang bisa menjamin itu. Yang kami berikan adalah gambaran jujur tentang posisimu dan langkah nyata untuk memperbaikinya.",
  },
];

/** The five rows of the sample report card shown in the hero. */
const SAMPLE = [
  { label: "CV", note: "Sudah kuat", pct: 85 },
  { label: "IELTS", note: "6.0, target 6.5", pct: 60 },
  { label: "Beasiswa", note: "2 pilihan cocok", pct: 70 },
  { label: "Esai", note: "Draf pertama", pct: 40 },
  { label: "Program & kampus", note: "Belum dipilih", pct: 15 },
];

function SectionHead({ badge, title, sub }: { badge: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-14">
      <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-primary-100 text-xs sm:text-sm text-primary-700 font-medium mb-4">
        {badge}
      </span>
      <h2 className={`text-[1.7rem] leading-tight sm:text-4xl font-extrabold text-foreground ${HEADING}`}>
        {title}
      </h2>
      {sub && <p className="mt-3 text-text-muted text-base sm:text-lg">{sub}</p>}
    </div>
  );
}

function ReportCard() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="rounded-3xl bg-white border border-border/70 shadow-[var(--shadow-xl)] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-text-muted">Contoh report card</p>
            <p className={`mt-0.5 text-lg font-bold text-foreground ${HEADING}`}>Kesiapan kamu</p>
          </div>
          <span className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#c6ddef] px-3 py-1.5 text-xs font-bold text-primary-900">
            Jalur B
          </span>
        </div>

        <p className="mt-3 rounded-2xl bg-primary-50 px-4 py-3 text-sm text-primary-800">
          Kamu bisa siap mendaftar dalam <b>3–6 bulan</b>.
        </p>

        <ul className="mt-5 space-y-3.5">
          {SAMPLE.map((row) => (
            <li key={row.label}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-foreground">{row.label}</span>
                <span className="text-text-muted text-xs">{row.note}</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-primary-50 overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${row.pct}%` }} />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 border-t border-border/70 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">Langkah berikutnya</p>
          <ul className="mt-2.5 space-y-2 text-sm text-foreground">
            {["Naikkan IELTS ke 6.5", "Selesaikan draf esai", "Pilih 3 kampus tujuan"].map((s) => (
              <li key={s} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary">
                  <Icon name="check" size={12} />
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function ReadinessLanding() {
  return (
    <div className="force-light min-h-screen bg-white pb-20 lg:pb-0">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md shadow-[var(--shadow-sm)] border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/readiness" className="flex-shrink-0" aria-label="Satu Tuju">
            <Logo variant="main" size="sm" />
          </Link>
          <div className="flex items-center gap-1 sm:gap-3">
            <a href="#cara-kerja" className="hidden sm:block text-sm font-medium text-primary-700 hover:text-primary-800 px-3 py-2">
              Cara kerja
            </a>
            <a href="#jalur" className="hidden sm:block text-sm font-medium text-primary-700 hover:text-primary-800 px-3 py-2">
              Jalur
            </a>
            <Link href="/login" className="text-sm font-medium text-primary-700 hover:text-primary-800 px-3 py-2">
              Login
            </Link>
            <a href={REGISTER_HREF} className="hidden lg:inline-flex btn-primary px-5 py-2.5 rounded-xl text-sm">
              Cek kesiapanmu
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-24 pb-14 lg:pt-32 lg:pb-24">
          <div
            className="absolute -top-24 -right-24 w-[420px] h-[420px] lg:w-[600px] lg:h-[600px] rounded-full pointer-events-none animate-blob-drift"
            style={{ background: "#c6ddef", filter: "blur(110px)", opacity: 0.7 }}
          />
          <div
            className="absolute -bottom-32 -left-24 w-[380px] h-[380px] lg:w-[550px] lg:h-[550px] rounded-full pointer-events-none animate-blob-drift"
            style={{ background: "#d5c6ef", filter: "blur(110px)", opacity: 0.5, animationDelay: "3s", animationDirection: "reverse" }}
          />
          <div
            className="absolute top-16 left-1/4 w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] rounded-full pointer-events-none animate-blob-drift"
            style={{ background: "#fef3d0", filter: "blur(100px)", opacity: 0.6, animationDelay: "5s" }}
          />
          <Image
            src="/illustrations/puzzle-piece.png"
            alt=""
            width={140}
            height={150}
            className="absolute top-28 right-10 opacity-10 pointer-events-none animate-float hidden lg:block"
          />

          <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-primary-200 text-xs sm:text-sm text-primary-700 font-medium">
                <Icon name="sparkles" size={14} />
                Global Readiness Program · gratis
              </span>
              <h1 className={`mt-5 text-[2.15rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem] font-extrabold text-foreground ${HEADING}`}>
                Seberapa siap kamu kuliah ke{" "}
                <span className="text-primary">luar negeri?</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-text-muted max-w-xl leading-relaxed">
                Isi profilmu dan dapatkan report card pribadi: posisimu sekarang, apa yang masih kurang,
                dan langkah berikutnya sampai kamu siap dipasangkan dengan mentor.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a href={REGISTER_HREF} className="btn-primary w-full sm:w-auto px-7 py-4 rounded-xl text-base font-bold">
                  Cek kesiapanmu
                  <Icon name="arrow-right" size={18} />
                </a>
                <a
                  href="#cara-kerja"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-7 py-4 rounded-xl text-base font-semibold text-primary-700 bg-white border border-primary-200 hover:bg-primary-50 transition"
                >
                  Lihat cara kerjanya
                </a>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-muted">
                {["Tanpa biaya pendaftaran", "Semua pendaftar dapat report card", "Mentor alumni luar negeri"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <span className="text-primary"><Icon name="check" size={15} /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <ReportCard />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="cara-kerja" className="scroll-mt-20 py-16 lg:py-24 bg-[#f5f7fb]">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <SectionHead
              badge="Cara kerja"
              title="Dari bingung mulai dari mana, sampai punya mentor."
              sub="Empat langkah, dan kamu boleh mengulanginya sampai siap."
            />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="relative rounded-2xl bg-white border border-border/70 p-5 lg:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary">
                      <Icon name={s.icon} size={22} />
                    </span>
                    <span className={`text-sm font-bold text-primary-300 ${HEADING}`}>Langkah {i + 1}</span>
                  </div>
                  <h3 className={`mt-4 text-lg font-bold text-foreground ${HEADING}`}>{s.title}</h3>
                  <p className="mt-2 text-sm text-text-muted leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Four paths */}
        <section id="jalur" className="scroll-mt-20 py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <SectionHead
              badge="Empat jalur"
              title="Semua orang punya jalurnya."
              sub="Jalurmu ditentukan dari kesiapanmu hari ini, dan bisa berubah kapan saja."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PATHS.map((p) => (
                <article
                  key={p.code}
                  className="rounded-3xl p-6 flex flex-col"
                  style={{ background: p.bg, color: p.fg }}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-5xl font-extrabold leading-none ${HEADING}`}>{p.code}</span>
                    <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-semibold">{p.time}</span>
                  </div>
                  <h3 className={`mt-6 text-lg font-bold leading-snug ${HEADING}`}>{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-90">{p.body}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 flex items-start justify-center gap-2 text-sm text-text-muted text-center max-w-2xl mx-auto">
              <span className="mt-0.5 text-primary flex-shrink-0"><Icon name="refresh" size={16} /></span>
              Setiap kamu memperbarui profil, kesiapanmu dinilai ulang. Naik ke Jalur A berarti dipasangkan dengan mentor.
            </p>
          </div>
        </section>

        {/* Free toolkit */}
        <section className="py-16 lg:py-24 bg-[#f5f7fb]">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <SectionHead
              badge="Gratis untuk semua jalur"
              title="Yang kamu dapat tanpa membayar apa pun."
              sub="Report card kamu menunjukkan mana yang perlu dikerjakan lebih dulu."
            />
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {FREE.map((f) => (
                <div key={f.title} className="rounded-2xl bg-white border border-border/70 p-4 sm:p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-primary">
                    <Icon name={f.icon} size={20} />
                  </span>
                  <h3 className={`mt-3 text-base font-bold text-foreground ${HEADING}`}>{f.title}</h3>
                  <p className="mt-1 text-[13px] sm:text-sm text-text-muted leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-white border border-primary-200 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                <Icon name="calendar" size={22} />
              </span>
              <div>
                <h3 className={`text-base font-bold text-foreground ${HEADING}`}>Konsultasi gratis 30 menit dengan mentor</h3>
                <p className="mt-1 text-sm text-text-muted">
                  Ajukan sesuai jadwal yang dibuka mentor, apa pun jalurmu. Satu kali setiap tiga bulan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Optional paid products */}
        <section className="py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <SectionHead
              badge="Pilihan, bukan syarat"
              title="Mau dibantu lebih dalam?"
              sub="Tiga layanan untuk yang ingin bergerak lebih cepat. Mentorship dan report card tetap gratis."
            />
            <div className="grid gap-4 md:grid-cols-3">
              {PRODUCTS.map((p) => (
                <div key={p.name} className="rounded-3xl border border-border/70 bg-white p-6 flex flex-col">
                  <h3 className={`text-lg font-bold text-foreground ${HEADING}`}>{p.name}</h3>
                  <p className="mt-3 flex items-baseline gap-2">
                    <span className={`text-3xl font-extrabold text-primary ${HEADING}`}>{p.price}</span>
                    <span className="text-sm text-text-muted">{p.unit}</span>
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-primary flex-shrink-0"><Icon name="check" size={16} /></span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Honest promise */}
        <section className="pb-16 lg:pb-24">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#fef3d0] p-7 sm:p-10">
              <p className={`text-xl sm:text-2xl font-bold text-primary-900 leading-snug ${HEADING}`}>
                Kami tidak menjanjikan beasiswa. Kami menjanjikan gambaran yang jujur dan langkah yang nyata.
              </p>
              <p className="mt-3 text-sm sm:text-base text-primary-900/80 leading-relaxed">
                Kalau hari ini kamu belum siap, kami akan bilang begitu, lalu menunjukkan cara menuju siap.
                Kalau jalur lain lebih cocok buatmu, itu juga akan kami sampaikan.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 py-16 lg:py-24 bg-[#f5f7fb]">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
            <SectionHead badge="FAQ" title="Pertanyaan yang sering ditanyakan." />
            <div className="space-y-3">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-border/70 bg-white px-5 py-4 hover:border-primary-200 transition-colors"
                >
                  <summary className={`flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-foreground ${HEADING}`}>
                    {item.q}
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center text-text-muted group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-text-muted leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section id="daftar" className="scroll-mt-16 relative bg-primary py-16 lg:py-24 overflow-hidden">
          <div
            className="absolute -top-20 -left-32 w-[400px] h-[400px] rounded-full pointer-events-none animate-blob-drift"
            style={{ background: "#2e4a9a", filter: "blur(100px)", opacity: 0.55 }}
          />
          <div
            className="absolute -bottom-20 -right-20 w-[450px] h-[450px] rounded-full pointer-events-none animate-blob-drift"
            style={{ background: "#5c4b9e", filter: "blur(110px)", opacity: 0.4, animationDelay: "3s", animationDirection: "reverse" }}
          />
          <Image
            src="/illustrations/puzzle-group.png"
            alt=""
            width={150}
            height={150}
            className="absolute -left-8 -bottom-8 opacity-10 pointer-events-none -rotate-12 animate-float"
          />
          <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
            <Image src="/logo-main-white.png" alt="Satu Tuju" width={80} height={54} className="mx-auto mb-6 opacity-80" />
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight ${HEADING}`}>
              Mulai dari tahu posisimu.
            </h2>
            <p className="mt-4 text-primary-200 text-base sm:text-lg">
              Pendaftaran batch pertama 2027 segera dibuka. Gabung komunitas sekarang supaya kamu yang pertama tahu.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-primary-50 shadow-[var(--shadow-lg)] transition-all text-base"
              >
                Gabung komunitas
                <Icon name="arrow-right" size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary-900 text-primary-200 py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <Logo variant="main" size="sm" tone="light" />
          <div className="flex items-center gap-5">
            <Link href="/terms" className="hover:text-white">Syarat</Link>
            <Link href="/privacy" className="hover:text-white">Privasi</Link>
            <a href="mailto:hello@satutuju.id" className="hover:text-white">hello@satutuju.id</a>
          </div>
        </div>
      </footer>

      {/* Sticky CTA: phones and tablets only */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border/70 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a href={REGISTER_HREF} className="btn-primary w-full py-3.5 rounded-xl text-base font-bold">
          Cek kesiapanmu
          <Icon name="arrow-right" size={18} />
        </a>
      </div>
    </div>
  );
}
