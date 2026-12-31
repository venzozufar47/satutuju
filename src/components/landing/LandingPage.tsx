import dynamic from "next/dynamic";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import MobileHeroSection from "./MobileHeroSection";
import UniversityLogoMarquee from "./UniversityLogoMarquee";
import StickyValueProps from "./StickyValueProps";
import HowItWorks from "./HowItWorks";
import FaqSection from "./FaqSection";
import CTABanner from "./CTABanner";
import Footer from "./Footer";
import AdminOnlyToolbar from "./AdminOnlyToolbar";
import ProductsSection from "@/components/mulai/ProductsSection";
import {
  PhotoEditProvider,
  type PhotoEditInitialData,
} from "@/lib/photo-edit-context";
import type { LandingVariant } from "@/lib/landing-rework";

// Code-split: mentor showcases hydrate lazily so the initial JS bundle
// stays slim. SSR is still on so the HTML carries their content.
const MentorMarquee = dynamic(() => import("./MentorMarquee"));
const MobileMentorMarquee = dynamic(() => import("./MobileMentorMarquee"));

interface LandingPageProps {
  /** Server-picked random background index (avoids client-side swap flicker). */
  initialBgIndex: number;
  /** Server-prefetched landing data so PhotoEditProvider hydrates without
   *  a client round-trip — mentor photos appear immediately, no fade-gate. */
  initialData: PhotoEditInitialData;
  /** Rework copy and link overrides; omitted on the live landing page. */
  variant?: LandingVariant;
}

export default function LandingPage({ initialBgIndex, initialData, variant }: LandingPageProps) {
  return (
    <PhotoEditProvider initialData={initialData}>
      <div className="force-light min-h-screen">
        <Navbar homeHref={variant?.homeHref} />
        <main>
          {/* Hero — mobile/tablet (<lg) gets V2 mentor-grid layout, lg+ keeps the existing 7/5 hero */}
          <div className="lg:hidden">
            <MobileHeroSection initialBgIndex={initialBgIndex} variant={variant} />
          </div>
          <div className="hidden lg:contents">
            <HeroSection initialBgIndex={initialBgIndex} variant={variant} />
          </div>
          <UniversityLogoMarquee />
          {variant?.products && <ProductsSection products={variant.products} />}
          {/* Mentor showcase — mobile gets the snap-carousel + filters layout, lg+ keeps the cinematic dark stage */}
          <div className="lg:hidden">
            <MobileMentorMarquee />
          </div>
          <div className="hidden lg:contents">
            <MentorMarquee />
          </div>
          <StickyValueProps />
          <HowItWorks variant={variant} />
          <FaqSection />
          <CTABanner variant={variant} />
        </main>
        <Footer />
        <AdminOnlyToolbar />
      </div>
    </PhotoEditProvider>
  );
}
