import {
  formatPrice,
  INSTAGRAM_URL,
  PICKUP_LOCATION,
  PICKUP_MAP_URL,
  PRICE,
  SITE_URL,
} from "./config";

export const SITE_TITLE = "Gula Aren Cair Homemade 500 ml di Sleman | Arenco";
export const SITE_DESCRIPTION = "Arenco menyediakan gula aren cair homemade 500 ml di Sleman. Cek harga, kegunaan, cara simpan, dan titik pickup. Pesan lewat WhatsApp.";

export const faq = [
  ["Apa itu Arenco?", "Arenco adalah gula aren cair homemade dalam botol 500 ml untuk minuman, camilan, dan masakan."],
  ["Berapa ukuran botolnya?", "Satu botol gula aren cair Arenco berisi 500 ml."],
  ["Berapa harganya?", PRICE === null ? "Harga per botol belum diisi." : `Harga satu botol gula aren cair Arenco 500 ml adalah ${formatPrice(PRICE)}.`],
  ["Bagaimana cara menyimpannya?", "Simpan gula aren cair Arenco di kulkas, terutama setelah botol dibuka."],
  ["Bagaimana cara pesan?", "Pilih jumlah botol di bagian pesan, lalu kirim pesan pemesanan Arenco lewat WhatsApp."],
  ["Di mana bisa ambil pesanan?", PICKUP_LOCATION ? `Area pickup Arenco saat ini di ${PICKUP_LOCATION}. ${PICKUP_MAP_URL ? "Lihat titik temu di tautan Google Maps pada bagian pesan." : "Tanyakan titik temu lewat WhatsApp."}` : "Lokasi pengambilan Arenco belum diisi. Tanyakan lewat WhatsApp."],
] as const;

export function structuredData() {
  const base = SITE_URL ?? "";
  const organization = `${base}#organization`;
  const website = `${base}#website`;
  const webpage = `${base}#webpage`;
  const product = `${base}#product`;
  const faqPage = `${base}#faq`;
  const asset = (path: string) => SITE_URL ? new URL(path, SITE_URL).toString() : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organization,
        name: "Arenco",
        ...(SITE_URL ? { url: SITE_URL, logo: asset("/brand-mark.png") } : {}),
        sameAs: [INSTAGRAM_URL],
      },
      {
        "@type": "WebSite",
        "@id": website,
        ...(SITE_URL ? { url: SITE_URL } : {}),
        name: "Arenco",
        inLanguage: "id-ID",
        publisher: { "@id": organization },
      },
      {
        "@type": "WebPage",
        "@id": webpage,
        ...(SITE_URL ? { url: SITE_URL } : {}),
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "id-ID",
        isPartOf: { "@id": website },
        mainEntity: { "@id": product },
        hasPart: { "@id": faqPage },
      },
      {
        "@type": "Product",
        "@id": product,
        name: "Gula Aren Cair Homemade Arenco 500 ml",
        description: "Gula aren cair homemade Arenco dalam botol 500 ml untuk minuman, camilan, dan masakan.",
        size: "500 ml",
        brand: { "@id": organization },
        ...(SITE_URL ? { url: SITE_URL, image: asset("/gula-aren-sebelum-dikemas.webp") } : {}),
        ...(PRICE !== null ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            price: PRICE,
            seller: { "@id": organization },
            ...(SITE_URL ? { url: `${SITE_URL}#pesan` } : {}),
          },
        } : {}),
      },
      {
        "@type": "FAQPage",
        "@id": faqPage,
        isPartOf: { "@id": webpage },
        inLanguage: "id-ID",
        mainEntity: faq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}
