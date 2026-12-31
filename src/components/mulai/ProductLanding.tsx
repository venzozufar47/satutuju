import dynamic from "next/dynamic";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Navbar from "@/components/landing/Navbar";
import UniversityLogoMarquee from "@/components/landing/UniversityLogoMarquee";
import Footer from "@/components/landing/Footer";
import ProductsSection from "./ProductsSection";
import { PhotoEditProvider, type PhotoEditInitialData } from "@/lib/photo-edit-context";
import { PRODUCT_CARDS, type ProductPage } from "@/lib/rework-products";

const MentorMarquee = dynamic(() => import("@/components/landing/MentorMarquee"));
const MobileMentorMarquee = dynamic(() => import("@/components/landing/MobileMentorMarquee"));

const headingFont = "font-[family-name:var(--font-heading)]";

/** Funnel page for one paid product (CV review, essay review, IELTS class). */
export default function ProductLanding({
  product,
  initialData,
}: {
  product: ProductPage;
  initialData: PhotoEditInitialData;
}) {
  const ctaHref = `/mulai/daftar?minat=${product.interest}`;
  const others = PRODUCT_CARDS.filter((p) => p.interest !== product.interest);

  return (
    <PhotoEditProvider initialData={initialData}>
      <div className="force-light min-h-screen bg-white">
        <Navbar homeHref="/mulai" />
        <main className="pb-20 lg:pb-0">
          <section className="bg-primary-50 px-5 pb-12 pt-24 sm:px-6 lg:pb-20 lg:pt-32">
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex rounded-full border border-primary-200/50 bg-white px-4 py-1.5 text-sm font-semibold text-primary-700">
                {product.eyebrow}
              </p>
              <h1 className={`mt-5 text-[32px] font-extrabold leading-[1.1] tracking-tight text-primary sm:text-5xl ${headingFont}`}>
                {product.headline}
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
                {product.subheadline}
              </p>
              <p className={`mt-6 text-3xl font-extrabold text-foreground ${headingFont}`}>
                {product.price}
                <span className="ml-2 text-sm font-medium text-text-muted-2 font-sans">
                  {product.priceNote}
                </span>
              </p>
              <Link
                href={ctaHref}
                className="btn-primary mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-base font-bold shadow-[var(--shadow-lg)] sm:w-auto"
              >
                {product.cta}
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </section>

          <UniversityLogoMarquee />

          <section className="px-5 py-14 sm:px-6 lg:py-20">
            <div className="mx-auto max-w-5xl">
              <h2 className={`text-[26px] font-extrabold leading-tight text-foreground sm:text-4xl ${headingFont}`}>
                {product.benefitsHeading}
              </h2>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {product.benefits.map((b) => (
                  <div key={b.title} className="rounded-2xl border border-border bg-white p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary">
                      <Icon name="check" size={18} />
                    </span>
                    <h3 className={`mt-4 text-lg font-bold text-foreground ${headingFont}`}>{b.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{b.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="lg:hidden">
            <MobileMentorMarquee />
          </div>
          <div className="hidden lg:contents">
            <MentorMarquee />
          </div>

          <section className="bg-primary-50 px-5 py-14 sm:px-6 lg:py-20">
            <div className="mx-auto max-w-3xl">
              <h2 className={`text-[26px] font-extrabold leading-tight text-foreground sm:text-4xl ${headingFont}`}>
                Cukup 3 langkah aja
              </h2>
              <ol className="mt-8 flex flex-col gap-4">
                {product.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4 rounded-2xl bg-white p-5">
                    <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-primary text-base font-extrabold text-white ${headingFont}`}>
                      {i + 1}
                    </span>
                    <div>
                      <h3 className={`text-base font-bold text-foreground ${headingFont}`}>{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-text-muted">{s.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="px-5 py-14 sm:px-6 lg:py-20">
            <div className="mx-auto max-w-3xl">
              <h2 className={`text-[26px] font-extrabold leading-tight text-foreground sm:text-4xl ${headingFont}`}>
                Yang sering ditanyain
              </h2>
              <div className="mt-6 flex flex-col">
                {product.faqs.map((f) => (
                  <details key={f.q} className="group border-b border-border py-1">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Icon name="chevron-down" size={18} className="flex-none text-text-muted-2 transition group-open:rotate-180" />
                    </summary>
                    <p className="pb-4 text-sm leading-relaxed text-text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-primary px-5 py-14 text-center sm:px-6 lg:py-20">
            <div className="mx-auto max-w-2xl">
              <h2 className={`text-3xl font-extrabold leading-tight text-white sm:text-4xl ${headingFont}`}>
                {product.headline}
              </h2>
              <p className="mt-3 text-base text-primary-100">
                {product.price}, {product.priceNote}.
              </p>
              <Link
                href={ctaHref}
                className="mt-7 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-bold text-primary shadow-[var(--shadow-lg)] sm:w-auto"
              >
                {product.cta}
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </section>

          <ProductsSection
            products={others}
            heading="Butuh yang lain juga?"
            subheading="Semua layanan Satu Tuju dikerjain bareng alumni kampus top dunia."
          />
        </main>
        <Footer />

        {/* Sticky button on phones, where most visitors come from. */}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <Link
            href={ctaHref}
            className="btn-primary flex min-h-12 items-center justify-center rounded-xl text-base font-bold"
          >
            {product.cta} · {product.price}
          </Link>
        </div>
      </div>
    </PhotoEditProvider>
  );
}
