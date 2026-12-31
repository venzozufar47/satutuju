import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductLanding from "@/components/mulai/ProductLanding";
import { fetchLandingData } from "@/lib/landing-data-server";
import { PRODUCT_PAGES, type ProductPage } from "@/lib/rework-products";

export const dynamic = "force-dynamic";

type Params = Promise<{ produk: string }>;

function findProduct(slug: string): ProductPage | undefined {
  return Object.hasOwn(PRODUCT_PAGES, slug)
    ? PRODUCT_PAGES[slug as ProductPage["interest"]]
    : undefined;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const product = findProduct((await params).produk);
  return {
    title: product?.metaTitle,
    description: product?.subheadline,
    robots: { index: false, follow: false },
  };
}

export default async function Produk({ params }: { params: Params }) {
  const product = findProduct((await params).produk);
  if (!product) notFound();
  const initialData = await fetchLandingData();
  return <ProductLanding product={product} initialData={initialData} />;
}
