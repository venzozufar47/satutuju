import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { BG_PHOTOS } from "@/lib/landing-bg-photos";
import { fetchLandingData } from "@/lib/landing-data-server";
import { MENTORING_VARIANT } from "@/lib/landing-rework";

// 2027 rework, mentoring funnel: same sections as `/`, with new hero copy,
// new steps and buttons that lead to the data form. Not indexed while
// it is under review.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export const dynamic = "force-dynamic";

export default async function Mentoring() {
  const initialData = await fetchLandingData();
  const initialBgIndex = Math.floor(Math.random() * BG_PHOTOS.length);
  return (
    <LandingPage
      initialBgIndex={initialBgIndex}
      initialData={initialData}
      variant={MENTORING_VARIANT}
    />
  );
}
