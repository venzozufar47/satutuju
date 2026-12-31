import type { Metadata } from "next";
import ReadinessLanding from "@/components/readiness/ReadinessLanding";

export const metadata: Metadata = {
  title: "Global Readiness Program — Satu Tuju",
  description:
    "Cari tahu seberapa siap kamu kuliah ke luar negeri. Isi profil, dapat report card pribadi, dan ikuti langkahnya sampai siap dipasangkan dengan mentor.",
  // Draft of the 2027 rework: keep it out of search results until launch.
  robots: { index: false, follow: false },
};

export default function ReadinessPage() {
  return <ReadinessLanding />;
}
