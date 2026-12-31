import { PRODUCT_CARDS, type ProductCard } from "@/lib/rework-products";

/**
 * Copy and link overrides for the 2027 rework landing pages: the main page
 * (`/mulai`, all products) and the mentoring funnel (`/mulai/mentoring`).
 * The live landing page (`/`) passes no variant and stays unchanged.
 */
export interface LandingVariant {
  /** Where the primary buttons lead. */
  ctaHref: string;
  /** Where the navbar logo leads. */
  homeHref: string;
  /** Product cards shown under the hero (main page only). */
  products?: ProductCard[];
  hero: {
    badge: string;
    /** Replaces the fixed big headline of the live hero. */
    mainHeadline: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    statFree: string;
  };
  howItWorks: {
    heading: string;
    subheading: string;
    steps: { title: string; description: string }[];
  };
  finalCta: {
    subheading: string;
    primary: string;
  };
}

export const MENTORING_VARIANT: LandingVariant = {
  ctaHref: "/mulai/daftar?minat=mentoring",
  homeHref: "/mulai",
  hero: {
    badge: "Mentorship 1-on-1 bareng alumni kampus top dunia",
    mainHeadline: "Kuliah di luar negeri lebih dekat dari yang kamu kira",
    headlineLine1: "Mau lanjut S2 ke luar negeri?",
    headlineLine2: "Mentor Satu Tuju temenin kamu selangkah demi selangkah",
    subheadline:
      "Dibimbing 1-on-1 sama alumni kampus top dunia yang udah ngelewatin jalan yang sama, dari riset kampus sampai mock interview",
    primaryCta: "Mulai langkah pertamamu",
    statFree:
      "Kirim data dan dokumen kamu, report card pribadi kami kirim lewat WhatsApp.",
  },
  howItWorks: {
    heading: "Cukup 3 langkah aja",
    subheading: "Buat tau posisi kamu dan langkah berikutnya",
    steps: [
      {
        title: "Isi data dan unggah dokumen",
        description:
          "Ceritain kampus dan negara impian kamu, lalu unggah CV, essay, dan skor IELTS kalau udah ada. Belum lengkap juga ngga apa-apa",
      },
      {
        title: "Tim kami baca profil kamu",
        description:
          "Bukan hasil instan. Profil dan dokumen kamu kami telaah satu per satu, jadi butuh waktu beberapa hari",
      },
      {
        title: "Report card masuk ke WhatsApp kamu",
        description:
          "Kamu dapet report card pribadi berisi posisi kamu sekarang, langkah berikutnya, dan mentor yang cocok buat nemenin kamu",
      },
    ],
  },
  finalCta: {
    subheading:
      "Kirim data kamu sekarang, atau gabung komunitas SatuTuju buat liat-liat dulu.",
    primary: "Mulai langkah pertamamu",
  },
};

export const HUB_VARIANT: LandingVariant = {
  ...MENTORING_VARIANT,
  ctaHref: "/mulai/daftar",
  products: PRODUCT_CARDS,
  hero: {
    badge: "Persiapan S2 luar negeri, lengkap di satu tempat",
    mainHeadline: "Satu tempat buat semua persiapan S2 kamu ke luar negeri",
    headlineLine1: "Mau lanjut S2 ke luar negeri?",
    headlineLine2: "Dari mentor sampai review dokumen, semuanya ada",
    subheadline:
      "Mentoring 1-on-1 bareng alumni kampus top dunia, review CV dan essay, sampai kelas IELTS. Pilih yang kamu butuhin, atau mulai dari report card pribadi kamu",
    primaryCta: "Mulai langkah pertamamu",
    statFree:
      "Kirim data dan dokumen kamu, report card pribadi kami kirim lewat WhatsApp.",
  },
};
