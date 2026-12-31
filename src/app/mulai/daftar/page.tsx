import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReadinessForm from "@/components/mulai/ReadinessForm";

export const metadata: Metadata = {
  title: "Mulai langkah pertamamu | SatuTuju",
  robots: { index: false, follow: false },
};

export default function Daftar() {
  return (
    <div className="force-light min-h-screen bg-surface-elevated">
      <header className="mx-auto flex max-w-lg items-center justify-between px-5 py-4">
        <Link href="/mulai" aria-label="Satu Tuju">
          <Image src="/logo-wordmark.png" alt="Satu Tuju" width={3201} height={757} className="h-7 w-auto" priority />
        </Link>
        <Link href="/mulai" className="py-3 text-sm font-semibold text-primary">
          Kembali
        </Link>
      </header>
      <main className="mx-auto max-w-lg px-5 pb-16 pt-2">
        <ReadinessForm />
      </main>
    </div>
  );
}
