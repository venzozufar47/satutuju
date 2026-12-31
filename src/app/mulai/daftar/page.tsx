import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mulai langkah pertamamu | SatuTuju",
  robots: { index: false, follow: false },
};

// Placeholder until the data and document form is built.
export default function Daftar() {
  return (
    <main className="force-light min-h-screen flex items-center justify-center bg-white px-5">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)]">
          Formulir sedang disiapkan
        </h1>
        <p className="mt-3 text-sm text-text-muted-2">
          Di sini nanti kamu mengisi data diri dan mengunggah dokumen. Report
          card pribadimu dikirim lewat WhatsApp setelah profilmu ditelaah.
        </p>
        <Link
          href="/mulai"
          className="btn-primary mt-6 inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold"
        >
          Kembali
        </Link>
      </div>
    </main>
  );
}
