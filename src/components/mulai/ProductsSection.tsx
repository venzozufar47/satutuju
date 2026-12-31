import Link from "next/link";
import Icon from "@/components/ui/Icon";
import type { ProductCard } from "@/lib/rework-products";

/** Product cards. Used on the main rework page and, with `exclude`, as the
 *  "need something else?" block on each funnel page. */
export default function ProductsSection({
  products,
  heading = "Pilih yang kamu butuhin",
  subheading = "Ambil satu, atau gabungin. Semuanya dikerjain bareng alumni yang udah pernah di posisi kamu.",
}: {
  products: ProductCard[];
  heading?: string;
  subheading?: string;
}) {
  return (
    <section id="produk" className="bg-primary-50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <h2 className="text-[26px] font-extrabold leading-tight text-foreground sm:text-4xl font-[family-name:var(--font-heading)]">
          {heading}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-muted">{subheading}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <Link
              key={p.interest}
              href={p.href}
              className="group flex flex-col rounded-2xl border border-border bg-white p-5 shadow-[var(--shadow-sm)] transition hover:border-primary hover:shadow-[var(--shadow-md)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary">
                <Icon name={p.icon} size={20} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-foreground font-[family-name:var(--font-heading)]">
                {p.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-text-muted">{p.description}</p>
              <p className="mt-4 text-lg font-extrabold text-primary font-[family-name:var(--font-heading)]">
                {p.price}
              </p>
              <p className="text-xs text-text-muted-2">{p.priceNote}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                Lihat detail
                <Icon name="arrow-right" size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
