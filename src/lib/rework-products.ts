/**
 * Products of the 2027 rework: the cards on the main page (`/mulai`) and
 * the content of each funnel page (`/mulai/cv`, `/mulai/essay`, `/mulai/ielts`).
 */

export const INTERESTS = ["mentoring", "cv", "essay", "ielts"] as const;
export type Interest = (typeof INTERESTS)[number];

export const INTEREST_LABEL: Record<Interest, string> = {
  mentoring: "Mentoring 1-on-1",
  cv: "Review CV",
  essay: "Review essay",
  ielts: "Kelas IELTS",
};

export interface ProductCard {
  interest: Interest;
  icon: string;
  title: string;
  description: string;
  price: string;
  priceNote: string;
  href: string;
}

export const PRODUCT_CARDS: ProductCard[] = [
  {
    interest: "mentoring",
    icon: "users",
    title: "Mentoring 1-on-1",
    description:
      "Dibimbing alumni kampus top dunia, dari riset kampus, essay, sampai mock interview.",
    price: "Lewat report card",
    priceNote: "Buat kamu yang udah siap dipasangkan",
    href: "/mulai/mentoring",
  },
  {
    interest: "cv",
    icon: "document",
    title: "Review CV",
    description: "CV kamu dibedah sama expert yang kamu pilih sendiri.",
    price: "Rp199 rb",
    priceNote: "Sekali review",
    href: "/mulai/cv",
  },
  {
    interest: "essay",
    icon: "edit",
    title: "Review essay",
    description: "Essay atau motivation letter kamu direview dua kali sampai kuat.",
    price: "Rp499 rb",
    priceNote: "Dua kali review",
    href: "/mulai/essay",
  },
  {
    interest: "ielts",
    icon: "book",
    title: "Kelas IELTS",
    description: "Kelas grup kecil 3–7 orang, 6 sesi bareng 1 mentor.",
    price: "Rp499 rb",
    priceNote: "Per orang, 6 sesi",
    href: "/mulai/ielts",
  },
];

export interface ProductPage {
  interest: Exclude<Interest, "mentoring">;
  metaTitle: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  price: string;
  priceNote: string;
  cta: string;
  benefitsHeading: string;
  benefits: { title: string; description: string }[];
  steps: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
}

const PAYMENT_FAQ = {
  q: "Bayarnya gimana?",
  a: "Setelah kamu kirim data, tim Satu Tuju menghubungi kamu lewat WhatsApp buat pilih jadwal dan pembayaran.",
};

export const PRODUCT_PAGES: Record<ProductPage["interest"], ProductPage> = {
  cv: {
    interest: "cv",
    metaTitle: "Review CV | SatuTuju",
    eyebrow: "Review CV",
    headline: "CV kamu dibedah sama alumni kampus top dunia",
    subheadline:
      "Tau persis bagian mana yang perlu diperbaiki, biar CV kamu siap dikirim ke kampus dan beasiswa impian.",
    price: "Rp199 rb",
    priceNote: "sekali review",
    cta: "Review CV saya",
    benefitsHeading: "Yang kamu dapet",
    benefits: [
      {
        title: "Expert pilihan kamu sendiri",
        description: "Pilih reviewer dari daftar mentor Satu Tuju yang tersedia.",
      },
      {
        title: "Dibaca orang yang pernah lolos",
        description: "Reviewer kamu alumni yang CV-nya pernah diterima kampus luar negeri.",
      },
      {
        title: "Catatan yang bisa langsung dikerjain",
        description: "Bukan cuma nilai, tapi apa yang perlu diubah dan kenapa.",
      },
    ],
    steps: [
      {
        title: "Kirim data dan CV kamu",
        description: "Isi formulir singkat dan unggah CV yang kamu punya sekarang.",
      },
      {
        title: "Pilih expert kamu",
        description: "Tim kami menghubungi kamu lewat WhatsApp buat pilih expert dan pembayaran.",
      },
      {
        title: "Terima hasil review",
        description: "Expert kamu membaca CV-nya dan mengirim catatan perbaikan.",
      },
    ],
    faqs: [
      {
        q: "Siapa yang review CV saya?",
        a: "Expert yang kamu pilih sendiri dari daftar mentor Satu Tuju yang tersedia.",
      },
      PAYMENT_FAQ,
    ],
  },
  essay: {
    interest: "essay",
    metaTitle: "Review essay | SatuTuju",
    eyebrow: "Review essay",
    headline: "Essay kamu direview dua kali sampai kuat",
    subheadline:
      "Essay sering jadi bagian paling susah. Kamu ngga perlu ngerjainnya sendirian.",
    price: "Rp499 rb",
    priceNote: "untuk dua kali review",
    cta: "Review essay saya",
    benefitsHeading: "Yang kamu dapet",
    benefits: [
      {
        title: "Dua kali review",
        description: "Review pertama buat arah dan isi, review kedua setelah kamu revisi.",
      },
      {
        title: "Expert pilihan kamu sendiri",
        description: "Pilih reviewer dari daftar mentor Satu Tuju yang tersedia.",
      },
      {
        title: "Buat essay dan motivation letter",
        description: "Berlaku buat essay beasiswa maupun motivation letter kampus.",
      },
    ],
    steps: [
      {
        title: "Kirim data dan essay kamu",
        description: "Isi formulir singkat dan unggah draf essay yang kamu punya sekarang.",
      },
      {
        title: "Pilih expert kamu",
        description: "Tim kami menghubungi kamu lewat WhatsApp buat pilih expert dan pembayaran.",
      },
      {
        title: "Review, revisi, review lagi",
        description: "Kamu terima catatan pertama, revisi, lalu essay kamu dibaca sekali lagi.",
      },
    ],
    faqs: [
      {
        q: "Siapa yang review essay saya?",
        a: "Expert yang kamu pilih sendiri dari daftar mentor Satu Tuju yang tersedia.",
      },
      PAYMENT_FAQ,
    ],
  },
  ielts: {
    interest: "ielts",
    metaTitle: "Kelas IELTS | SatuTuju",
    eyebrow: "Kelas IELTS",
    headline: "Kejar skor IELTS kamu bareng grup kecil",
    subheadline:
      "Enam sesi bareng satu mentor, dalam grup 3–7 orang, jadi kamu tetap dapet perhatian.",
    price: "Rp499 rb",
    priceNote: "per orang, untuk 6 sesi",
    cta: "Daftar kelas IELTS",
    benefitsHeading: "Isi kelasnya",
    benefits: [
      {
        title: "Sesi 1: pre-test dan pengenalan",
        description: "Tau posisi skor kamu sekarang sebelum mulai belajar.",
      },
      {
        title: "Sesi 2–5: empat materi",
        description: "Empat sesi materi, masing-masing 90 menit.",
      },
      {
        title: "Sesi 6: post-test dan debrief",
        description: "Lihat perkembangan kamu dan apa yang perlu dilatih setelah kelas.",
      },
    ],
    steps: [
      {
        title: "Kirim data kamu",
        description: "Isi formulir singkat. Kalau udah pernah tes, unggah sertifikatnya.",
      },
      {
        title: "Masuk grup kelas",
        description: "Tim kami menghubungi kamu lewat WhatsApp buat jadwal kelas dan pembayaran.",
      },
      {
        title: "Ikut 6 sesi",
        description: "Enam sesi, 90 menit per sesi, bareng satu mentor.",
      },
    ],
    faqs: [
      {
        q: "Berapa orang dalam satu kelas?",
        a: "Tiga sampai tujuh orang, dengan satu mentor.",
      },
      {
        q: "Berapa lama tiap sesi?",
        a: "Sembilan puluh menit per sesi, total enam sesi.",
      },
      PAYMENT_FAQ,
    ],
  },
};
